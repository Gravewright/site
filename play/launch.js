const pending = new Map();
const socketWindows = new Map();
const frame = document.querySelector('#vtt');
const portuguese=new URL(location.href).searchParams.get('lang')==='pt-BR';
const progress=portuguese ? {
  runtime:'Preparando sua mesa…',tools:'Carregando as ferramentas…',
  application:'Carregando o Gravewright…',campaign:'Abrindo sua campanha local…',
} : {
  runtime:'Preparing your tabletop…',tools:'Loading tabletop tools…',
  application:'Loading Gravewright…',campaign:'Opening your local campaign…',
};
document.documentElement.lang=portuguese?'pt-BR':'en';
document.querySelector('#privacy').textContent=portuguese
  ? 'Só você nesta mesa. A campanha fica salva neste navegador, sem enviar seus dados para o site.'
  : 'This table is yours alone. Your campaign stays in this browser, without sending your data to the website.';
let worker;
function fail(error) {
  document.querySelector('#boot').hidden = false;
  document.querySelector('#error').hidden = false;
  document.querySelector('#error').textContent = String(error);
}
function rpc(type, payload, socket, limit=120000) {
  return new Promise((resolve, reject) => {
    const id = crypto.randomUUID();
    const timer = setTimeout(() => {pending.delete(id); reject(new Error('Local Python request timed out.'));},limit);
    pending.set(id, {resolve,reject,timer});
    worker.postMessage({id,type,payload,socket});
  });
}
const toolStatus=document.querySelector('#tool-status');
const toolText={
  en:['Downloading wall detection (22 MB)…','Wall detection could not be downloaded. Try again.'],
  'pt-BR':['Baixando a detecção de paredes (22 MB)…','Não foi possível baixar a detecção de paredes. Tente novamente.'],
  es:['Descargando la detección de paredes (22 MB)…','No se pudo descargar la detección de paredes. Inténtalo de nuevo.'],
};
async function prepare(port) {
  const [loading,failed]=toolText[frame.contentDocument?.documentElement.lang] || toolText.en;
  toolStatus.textContent=loading;toolStatus.hidden=false;
  try {
    await rpc('prepare',null,null,900000);
    toolStatus.hidden=true;port.postMessage({});
  } catch(error) {
    console.warn(error);toolStatus.textContent=failed;port.postMessage({error:true});
    setTimeout(()=>{if(toolStatus.textContent===failed)toolStatus.hidden=true;},8000);
  }
}
async function start() {
  if (!navigator.serviceWorker || !navigator.locks) throw new Error('This browser needs Service Workers, Web Locks and IndexedDB. Open this site over HTTPS.');
  const controller = new AbortController();
  const lockTimeout = setTimeout(()=>controller.abort(),2000);
  await navigator.locks.request('gravewright-local-instance', {signal:controller.signal}, async () => {
    clearTimeout(lockTimeout);
    const workerURL=new URL('./worker.js',import.meta.url);
    workerURL.searchParams.set('v',new URL(import.meta.url).searchParams.get('v') || '');
    workerURL.searchParams.set('lang',new URL(location.href).searchParams.get('lang') || 'en');
    worker = new Worker(workerURL, {type:'module'});
    worker.onerror = event => fail(event.message);
    worker.onmessage = async ({data}) => {
      try {
        if (data.type === 'progress') document.querySelector('#status').textContent = progress[data.text] || data.text;
        else if (data.type === 'fatal') fail(data.error);
        else if (data.type === 'socket') {
          socketWindows.get(data.socket)?.postMessage(data,location.origin);
          if(data.event.type==='websocket.close') socketWindows.delete(data.socket);
        }
        else if (data.type === 'ready') {
          const registration = await navigator.serviceWorker.register('/gravewright-browser-sw.js',{scope:'/',updateViaCache:'none'});
          const routing = registration.installing || registration.waiting || registration.active;
          if (routing && routing.state !== 'activated') await new Promise((resolve,reject) => {
            const finish = error => {
              clearTimeout(timeout); routing.removeEventListener('statechange',check);
              error ? reject(error) : resolve();
            };
            const check = () => {
              if (routing.state === 'activated') finish();
              else if (routing.state === 'redundant') finish(new Error('The browser routing update failed. Reload the demo.'));
            };
            const timeout = setTimeout(()=>finish(new Error('The browser routing update timed out. Reload the demo.')),30000);
            routing.addEventListener('statechange',check); check();
          });
          await navigator.serviceWorker.ready;
          const channel = new MessageChannel();
          channel.port1.onmessage = ({data:binding}) => {
            channel.port1.close();
            // Native modules must finish loading before their controls can be
            // used. Keep the frame laid out so the tabletop measures correctly.
            frame.style.visibility = 'hidden';
            frame.onload = () => {
              frame.style.visibility = '';
              document.querySelector('#boot').hidden = true;
            };
            frame.src = '/play/vtt' + (data.info.campaign ? '/game/' + data.info.campaign : '/inside') + '?__browser=' + encodeURIComponent(binding.owner);
            frame.hidden = false;
          };
          registration.active.postMessage({type:'bind'},[channel.port2]);
        } else if (data.id) {
          const entry = pending.get(data.id);
          if (entry) {
            pending.delete(data.id); clearTimeout(entry.timer);
            data.error ? entry.reject(new Error(data.error)) : entry.resolve(data.result);
          }
        }
      } catch (error) { fail(error); }
    };
    // Hold the lock for the worker lifetime. Separate memory images must never
    // overwrite the same SQLite database in IndexedDB from different tabs.
    await new Promise(resolve => window.addEventListener('pagehide', () => {
      worker.terminate();
      for (const entry of pending.values()) {clearTimeout(entry.timer); entry.reject(new Error('Instance closed.'));}
      pending.clear(); resolve();
    }, {once:true}));
  }).catch(error=>{
    clearTimeout(lockTimeout);
    if(error.name==='AbortError') throw new Error('Your local Gravewright instance is already open in another tab. Close that tab and reload here to resume it.');
    throw error;
  });
}
navigator.serviceWorker?.addEventListener('message', async event => {
  if (event.data?.type !== 'http' || !event.ports[0]) return;
  try { event.ports[0].postMessage({result:await rpc('http',event.data.payload)}); }
  catch (error) { event.ports[0].postMessage({error:String(error)}); }
});
window.addEventListener('message', event => {
  if (event.origin !== location.origin) return;
  if(event.source !== frame.contentWindow && event.source?.opener !== frame.contentWindow) return;
  if (event.data?.type==='prepare' && event.ports[0]) void prepare(event.ports[0]);
  if (['open','send','close'].includes(event.data?.type)) {
    if(event.data.type==='open') socketWindows.set(event.data.socket,event.source);
    rpc(event.data.type,event.data.payload,event.data.socket).catch(fail);
  }
});
window.addEventListener('pageshow', event => {if (event.persisted) location.reload();});
start().catch(fail);
