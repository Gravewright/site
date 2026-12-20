/* Native WebSocket API backed by the same host consumer in the Python worker. */
(() => {
  const sockets=new Map();
  const owner=document.currentScript.dataset.owner;
  const bridge=window.parent!==window ? window.parent : window.opener?.parent;
  const openWindow=window.open.bind(window);
  window.open=(url,target,features)=>{
    const destination=new URL(url,location.href);
    if(destination.origin===location.origin && !destination.pathname.startsWith('/play/')) {
      destination.pathname='/play/vtt'+destination.pathname;
      destination.searchParams.set('__browser',owner);
    }
    return openWindow(destination.href,target,features);
  };
  class BrowserSocket extends EventTarget {
    static CONNECTING=0;static OPEN=1;static CLOSING=2;static CLOSED=3;
    CONNECTING=0;OPEN=1;CLOSING=2;CLOSED=3;
    constructor(url) {
      super();this.url=String(url);this.readyState=0;this.bufferedAmount=0;this.protocol='';this.extensions='';
      this.id=crypto.randomUUID();sockets.set(this.id,this);
      const match=new URL(url).pathname.match(/^\/ws\/tables\/([^/]+)\/$/);
      if(!match)throw new Error('Unsupported local socket');
      bridge.postMessage({type:'open',socket:this.id,payload:match[1]},location.origin);
    }
    send(data){if(this.readyState!==1)throw new DOMException('Socket is not open','InvalidStateError');bridge.postMessage({type:'send',socket:this.id,payload:JSON.parse(data)},location.origin);}
    close(){this.readyState=2;bridge.postMessage({type:'close',socket:this.id},location.origin);}
  }
  window.addEventListener('message',event=>{
    if(event.origin!==location.origin||event.source!==bridge||event.data.type!=='socket')return;
    const socket=sockets.get(event.data.socket);if(!socket)return;
    const data=event.data.event;let emitted;
    if(data.type==='websocket.accept'){socket.readyState=1;emitted=new Event('open');}
    if(data.type==='websocket.send')emitted=new MessageEvent('message',{data:data.text});
    if(data.type==='websocket.close'){socket.readyState=3;emitted=new CloseEvent('close',{code:data.code||1000});sockets.delete(socket.id);}
    if(emitted){socket.dispatchEvent(emitted);socket['on'+emitted.type]?.(emitted);}
  });
  window.WebSocket=BrowserSocket;
  // Wall detection downloads its analysis libraries on first use. The native tool
  // allows ten seconds for its first request, so open it once they are ready.
  const wallTool='[data-dock-tool="wall-training"]';
  let analysis='idle';
  window.addEventListener('click',event=>{
    const tool=event.target.closest?.(wallTool);
    if(!tool||analysis==='ready')return;
    event.preventDefault();event.stopImmediatePropagation();
    if(analysis==='loading')return;
    analysis='loading';tool.setAttribute('aria-busy','true');
    const channel=new MessageChannel();
    channel.port1.onmessage=({data})=>{
      channel.port1.close();tool.removeAttribute('aria-busy');
      analysis=data.error?'idle':'ready';
      if(!data.error)document.querySelector(wallTool)?.click();
    };
    bridge.postMessage({type:'prepare'},location.origin,[channel.port2]);
  },true);
})();
