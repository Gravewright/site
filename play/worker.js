import { loadPyodide } from './runtime/pyodide.mjs';

// Keep application code and the native import-map hashes on the same build.
// Only application downloads are versioned; /host/data stays visitor-owned.
function applicationURL(path) {
  const url=new URL(path,import.meta.url);
  url.searchParams.set('v',new URL(import.meta.url).searchParams.get('v') || '');
  return url;
}

let python;
let syncing=Promise.resolve();
let storageFailure;
function persist() {
  if(storageFailure) return Promise.reject(storageFailure);
  syncing=syncing.then(()=>new Promise((resolve,reject)=>python.FS.syncfs(false,error=>error?reject(error):resolve()))).catch(error=>{
    storageFailure=error;
    self.postMessage({type:'fatal',error:'Browser storage could not save this instance: '+String(error)});
    throw error;
  });
  return syncing;
}
function report(text) { self.postMessage({ type:'progress', text }); }
self.native_failure = error => self.postMessage({type:'fatal',error:String(error)});
self.native_socket_event = async (socket, raw) => {
  const event=JSON.parse(raw);
  if(event.type==='websocket.send') await persist();
  self.postMessage({type:'socket',socket,event});
};

async function boot() {
  report('runtime');
  python = await loadPyodide({ indexURL:new URL('./runtime/',import.meta.url).href });
  report('tools');
  await python.loadPackage(['pillow','cryptography','markupsafe','rpds-py','tzdata','numpy']);
  report('application');
  for (const [name, target] of [['dependencies.zip','/deps'],['host.zip','/host']]) {
    const response = await fetch(applicationURL(name));
    if (!response.ok) throw new Error(`${name}: ${response.status}`);
    python.unpackArchive(await response.arrayBuffer(),'zip',{extractDir:target});
  }
  for (const name of ['browser_settings','browser_host','moonfall_seed']) {
    const response=await fetch(applicationURL(`python/${name}.py`));
    if(!response.ok) throw new Error(`${name}: ${response.status}`);
    python.FS.writeFile(`/host/${name}.py`,await response.text());
  }
  python.FS.mkdirTree('/host/data');
  python.FS.mount(python.FS.filesystems.IDBFS,{},'/host/data');
  await new Promise((resolve,reject)=>python.FS.syncfs(true,error=>error?reject(error):resolve()));
  python.FS.mkdirTree('/host/data/media');
  const seedFiles=['moonfall-abbey-map.png','moonfall-isle-map.png','seraphina-vale.png','bram-ironwood.png','abbey-sentinel.png'].map(name=>['../assets/demo/'+name,name]);
  seedFiles.push(['moonfall-record.pdf','moonfall-record.pdf'],['packages/translator-0.2.2.zip','translator.zip']);
  for (const [path,name] of seedFiles) {
    const response=await fetch(new URL(path,import.meta.url));
    if(!response.ok) throw new Error(`${name}: ${response.status}`);
    python.FS.mkdirTree('/host/seed');python.FS.writeFile('/host/seed/'+name,new Uint8Array(await response.arrayBuffer()));
  }
  report('campaign');
  python.runPython("import sys; sys.path[:0] = ['/host', '/deps']");
  python.globals.set('browser_locale',new URL(import.meta.url).searchParams.get('lang') || 'en');
  python.runPython("import os; os.environ['GRAVEWRIGHT_BROWSER_LOCALE'] = browser_locale if browser_locale in ('en','pt-BR','es') else 'en'");
  python.runPython('import browser_host');
  const info=JSON.parse(python.runPython('browser_host.initialize()'));
  await python.runPythonAsync('await browser_host.start_background_tasks()');
  setInterval(()=>persist().catch(()=>{}),2000);
  await persist();return info;
}
// Token sight uses NumPy from the start. Wall detection alone needs scikit-learn. Its wheels are served with the other
// pinned runtime files and downloaded only when a visitor opens that tool.
const analysisPath=/^\/api\/maps\/[^/]+\/wall-training(?:[/?]|$)/;
let analysis;
function loadAnalysis() {
  analysis??=python.loadPackage(['scikit-learn']).then(()=>{
    if(!python.loadedPackages['scikit-learn']) throw new Error('The wall detection files could not be downloaded.');
  }).catch(error=>{analysis=undefined;throw error;});
  return analysis;
}
const ready=boot(); ready.then(info=>self.postMessage({type:'ready',info})).catch(error=>self.postMessage({type:'fatal',error:String(error)}));
let queue=Promise.resolve();
// Download beside the queue so the tabletop keeps answering; only the import of
// the libraries occupies Python.
async function prepareAnalysis() {
  await ready;await loadAnalysis();
  const warm=queue.then(()=>python.runPython('browser_host.prepare_wall_detection()'));
  queue=warm.catch(()=>{});
  return warm;
}
self.onmessage=({data})=> {
  if(data.type==='prepare') {
    prepareAnalysis().then(()=>self.postMessage({id:data.id,result:true}),error=>self.postMessage({id:data.id,error:String(error)}));
    return;
  }
  queue=queue.then(async()=>{
    try {
      await ready;
      if(storageFailure) throw storageFailure;
      python.globals.set('browser_payload',JSON.stringify(data.payload));
      python.globals.set('browser_socket',data.socket || '');
      let result;
      if(data.type==='http' && analysisPath.test(data.payload.path)) await loadAnalysis();
      if(data.type==='http') {result=JSON.parse(python.runPython('browser_host.http_request(browser_payload)'));await persist();}
      if(data.type==='open') await python.runPythonAsync('await browser_host.socket_open(browser_socket, browser_payload.strip(\'"\'))');
      if(data.type==='send') await python.runPythonAsync('await browser_host.socket_message(browser_socket, browser_payload)');
      if(data.type==='close') await python.runPythonAsync('await browser_host.socket_close(browser_socket)');
      self.postMessage({id:data.id,result});
    } catch(error) { self.postMessage({id:data.id,error:String(error)}); }
  });
};
