"""Message-port transport for the real Django host and Channels consumer.

Only scheduling and transport are adapted to the single-threaded WASM worker.
No replacement views, tabletop, sheets or domain command implementations.
"""
import asyncio
import base64
import json
import html
import importlib.util
import os
import sys
import uuid

os.chdir('/host')
os.environ['DJANGO_SETTINGS_MODULE'] = 'browser_settings'


def install_scheduler():
    # The dedicated worker already isolates blocking work from the browser UI.
    # Django sync code runs serially here; no executor thread exists in WASM.
    import asgiref.sync
    async def sync_call(self, *args, **kwargs):
        return self.func(*args, **kwargs)
    def async_call(self, *args, **kwargs):
        coroutine = self.awaitable(*args, **kwargs)
        try:
            coroutine.send(None)
        except StopIteration as result:
            return result.value
        coroutine.close()
        raise RuntimeError('This operation requires asynchronous browser transport')
    asgiref.sync.SyncToAsync.__call__ = sync_call
    asgiref.sync.AsyncToSync.__call__ = async_call
    async def to_thread(func, /, *args, **kwargs):
        return func(*args, **kwargs)
    asyncio.to_thread = to_thread


install_scheduler()


def defer(name):
    """Register a host module that executes on its first use.

    The wall detection service imports scikit-learn. The worker downloads those
    wheels before its first request, so opening the tabletop does not need them.
    """
    package, _, attribute = name.rpartition('.')
    spec = importlib.util.find_spec(name)
    spec.loader = importlib.util.LazyLoader(spec.loader)
    module = importlib.util.module_from_spec(spec)
    sys.modules[name] = module
    spec.loader.exec_module(module)
    setattr(sys.modules[package], attribute, module)


defer('gravewright.maps.wall_training')


def prepare_wall_detection():
    """Run the deferred imports before the native tool starts its request timer."""
    from gravewright.maps import wall_training
    return wall_training.MIN_WALL_REGIONS


import django
django.setup()
from django.conf import settings
from django.core.management import call_command
from django.test import Client
from django.contrib.auth import get_user_model
from django.contrib.sessions.backends.db import SessionStore

from channels.exceptions import ChannelFull
from channels.layers import InMemoryChannelLayer


class BrowserChannelLayer(InMemoryChannelLayer):
    """Deliver group messages without helper tasks.

    Synchronous host code waits for this call, and nothing else can run in the
    worker meanwhile. Each in-memory queue accepts its message immediately.
    """
    async def group_send(self, group, message):
        self.require_valid_group_name(group)
        self._clean_expired()
        for channel in list(self.groups.get(group, ())):
            try:
                await self.send(channel, message)
            except ChannelFull:
                pass


client = Client(raise_request_exception=False)
sockets = {}


def update_translator():
    """Move a campaign saved by an earlier demo build to the bundled languages."""
    from io import BytesIO
    from pathlib import Path
    from zipfile import ZipFile
    from gravewright.modules.marketplace import package_version
    from gravewright.modules.models import Package
    from gravewright.modules.packages import host
    archive = Path('/host/seed/translator.zip').read_bytes()
    with ZipFile(BytesIO(archive)) as bundle:
        manifest = json.loads(bundle.read('manifest.json'))
    installed = Package.objects.filter(module_id=manifest['id']).values_list('version', flat=True)
    # A visitor who removed the package keeps that choice.
    if installed and max(map(package_version, installed)) < package_version(manifest['version']):
        host().install_local(archive, expected_type='module')


def initialize():
    call_command('migrate', verbosity=0, interactive=False)
    if get_user_model().objects.exists():
        update_translator()
    else:
        from moonfall_seed import create
        create()
    user = get_user_model().objects.filter(role='owner').first()
    client.force_login(user)
    from gravewright.campaigns.models import Campaign
    campaign = Campaign.objects.filter(owner=user).first()
    return json.dumps({'campaign': str(campaign.pk) if campaign else None, 'user': str(user.pk)})


async def start_background_tasks():
    from gravewright.maps.delay_worker import DelayWorker
    global delay_worker
    delay_worker = DelayWorker()
    delay_worker.start()


def http_request(raw):
    payload = json.loads(raw)
    headers = {str(k):str(v) for k,v in payload.get('headers', {}).items()
               if k.lower() not in {'host','cookie','content-length','connection','origin'}}
    response = client.generic(payload['method'], payload['path'],
        data=base64.b64decode(payload.get('body','')),
        content_type=payload.get('contentType') or 'application/octet-stream',
        headers=headers)
    content = b''.join(response.streaming_content) if response.streaming else response.content
    result_headers = {k:v for k,v in response.items()
                      if k.lower() not in {'content-security-policy','x-frame-options','content-length','set-cookie'}}
    result_headers['Referrer-Policy'] = 'no-referrer'
    if 'text/html' in response.get('Content-Type',''):
        # Transport bootstrap is the sole addition to the host document. Native
        # templates, CSS, JavaScript and DOM structure are left unchanged.
        owner = html.escape(payload.get('browserOwner', ''), quote=True)
        bootstrap = f'<head><script src="/play/native-transport.js" data-owner="{owner}"></script>'
        content = content.replace(b'<head>', bootstrap.encode(), 1)
        result_headers['Content-Security-Policy'] = (
            "default-src 'self' blob: data:; script-src 'self' 'unsafe-inline' 'unsafe-eval' blob:; "
            "style-src 'self' 'unsafe-inline'; connect-src 'self' blob: data:; "
            "form-action 'self'; base-uri 'self'; object-src 'none'; frame-src 'self' blob:"
        )
    response.close()
    return json.dumps({'status':response.status_code, 'headers':result_headers,
                      'body':base64.b64encode(content).decode()})


async def socket_open(socket_id, campaign_id):
    from gravewright.realtime.consumers import TableConsumer
    from js import native_socket_event
    session = SessionStore(session_key=client.cookies[settings.SESSION_COOKIE_NAME].value)
    queue = asyncio.Queue()
    async def receive(): return await queue.get()
    async def send(message):
        await native_socket_event(socket_id, json.dumps(message))
        if message['type'] == 'websocket.close':
            await queue.put({'type':'websocket.disconnect','code':message.get('code',1000)})
    scope = {'type':'websocket','path':f'/ws/tables/{campaign_id}/',
             'url_route':{'kwargs':{'campaign_id':uuid.UUID(campaign_id)}},
             'session':session,'user':get_user_model().objects.get(pk=session['_auth_user_id']),
             'headers':[], 'query_string':b'', 'subprotocols':[]}
    task = asyncio.create_task(TableConsumer.as_asgi()(scope, receive, send))
    def completed(task):
        sockets.pop(socket_id, None)
        if not task.cancelled() and task.exception():
            from js import native_failure
            native_failure(str(task.exception()))
    task.add_done_callback(completed)
    sockets[socket_id] = (queue,task)
    await queue.put({'type':'websocket.connect'})


async def socket_message(socket_id, text):
    await sockets[socket_id][0].put({'type':'websocket.receive','text':text})


async def socket_close(socket_id):
    if socket_id in sockets:
        queue, task = sockets[socket_id]
        await queue.put({'type':'websocket.disconnect','code':1000})
        await task
        from js import native_socket_event
        await native_socket_event(socket_id, json.dumps({'type':'websocket.close','code':1000}))
