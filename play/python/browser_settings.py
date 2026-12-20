"""Browser execution profile for the unmodified Gravewright host."""
import os
from pathlib import Path
import secrets
import tempfile

Path('/host/data/tmp').mkdir(parents=True, exist_ok=True)
os.environ['TMPDIR'] = '/host/data/tmp'
tempfile.tempdir = '/host/data/tmp'

secret_path = Path('/host/data/browser-secret')
for kind in ('api', 'django'):
    Path('/host/data/extensions', kind).mkdir(parents=True, exist_ok=True)
if not secret_path.exists():
    secret_path.write_text(secrets.token_urlsafe(64))

os.environ.update({
    'PYTHON_DOTENV_DISABLED': '1', 'DJANGO_DEBUG': 'true',
    'DJANGO_ALLOW_ASYNC_UNSAFE': 'true',
    'GRAVEWRIGHT_DATABASE': '/host/data/gravewright.sqlite3',
    'GRAVEWRIGHT_MEDIA_ROOT': '/host/data/media',
    'GRAVEWRIGHT_MODULES_ROOT': '/host/data/modules',
    'GRAVEWRIGHT_CONTENT_ROOT': '/host/data/compendiums',
    'GRAVEWRIGHT_MAP_TILER': 'pillow',
    'DJANGO_SECRET_KEY': secret_path.read_text(),
    'GRAVEWRIGHT_API_MODULES_ROOT': '/host/data/extensions/api',
    'GRAVEWRIGHT_DJANGO_MODULES_ROOT': '/host/data/extensions/django',
})
from config.settings import *

# HTTP and WebSocket messages use the browser's message ports. Daphne's TCP
# listener is not needed; the actual Django views and Channels consumer remain.
INSTALLED_APPS = [app for app in INSTALLED_APPS if app != 'daphne']
DATABASES['default']['OPTIONS']['init_command'] = 'PRAGMA journal_mode=DELETE'
DATABASES['default']['CONN_MAX_AGE'] = None
PASSWORD_HASHERS = ['django.contrib.auth.hashers.PBKDF2PasswordHasher']
CHANNEL_LAYERS = {'default': {'BACKEND': 'browser_host.BrowserChannelLayer'}}
GRAVEWRIGHT_MARKETPLACE_URL = ''
GRAVEWRIGHT_RELEASES_REPOSITORY = ''
GRAVEWRIGHT_ASSISTANT_CLI = ()
GRAVEWRIGHT_MCP_ENABLED = False
