// Local search only: no account, remote API, or external search service.
(() => {
  const topics=document.querySelector('.kb-topic-menu');
  if(topics && matchMedia('(max-width: 680px)').matches) topics.open=false;
  const widget=document.querySelector('[data-search]');
  if(!widget) return;
  const input=widget.querySelector('input'), clear=widget.querySelector('[data-search-clear]');
  const results=widget.querySelector('ol'), status=widget.querySelector('[role="status"]');
  const normalize=text=>text.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
  let indexPromise, request=0, timer;
  const load=()=> indexPromise ||= fetch(widget.dataset.index).then(response=>{
    if(!response.ok) throw new Error(`Search index: ${response.status}`);
    return response.json();
  }).then(entries=>entries.filter(e=>e.locale===widget.dataset.locale).map(e=>({...e,normalized:normalize(e.title+' '+e.summary+' '+e.text)}))).catch(error=>{indexPromise=undefined;throw error;});
  async function search() {
    const generation=++request, query=normalize(input.value.trim());
    clear.hidden=!query;
    results.replaceChildren();
    results.hidden=!query;
    if(!query){status.textContent='';return;}
    status.textContent=widget.dataset.loadingLabel;
    try {
      const entries=await load();
      if(generation!==request) return;
      const terms=query.split(/\s+/);
      const matches=entries.filter(e=>terms.every(term=>e.normalized.includes(term))).sort((a,b)=>{
        const rank=e=>terms.reduce((n,term)=>n+(normalize(e.title).includes(term)?4:0)+(normalize(e.summary).includes(term)?1:0),0);
        return rank(b)-rank(a);
      });
      status.textContent=matches.length?`${matches.length} ${widget.dataset.resultsLabel}`:widget.dataset.emptyLabel;
      const base=new URL(widget.dataset.index,location.href);
      for(const entry of matches.slice(0,20)) {
        const li=document.createElement('li'), a=document.createElement('a'), label=document.createElement('small');
        a.href=new URL(entry.url,base).href;
        a.textContent=entry.title;
        label.textContent=entry.group;
        li.append(a,label);
        results.append(li);
      }
    } catch { if(generation===request) status.textContent=widget.dataset.errorLabel; }
  }
  input.addEventListener('input',()=>{clearTimeout(timer);++request;timer=setTimeout(search,130);});
  clear.addEventListener('click',()=>{clearTimeout(timer);input.value='';search();input.focus();});
  input.addEventListener('keydown',event=>{if(event.key==='Escape'){input.value='';search();}if(event.key==='ArrowDown'){event.preventDefault();results.querySelector('a')?.focus();}});
  results.addEventListener('keydown',event=>{
    if(event.key==='Escape'){input.focus();return;}
    if(!['ArrowDown','ArrowUp'].includes(event.key))return;
    const links=[...results.querySelectorAll('a')], at=links.indexOf(document.activeElement);
    event.preventDefault();
    (links[at+(event.key==='ArrowDown'?1:-1)]||input).focus();
  });
})();

// Table overflow remains reachable by keyboard. The full article is static HTML.
document.querySelectorAll('.table-wrap,.table-scroll').forEach(table=>{
  table.tabIndex=0;
  table.setAttribute('role','region');
  table.setAttribute('aria-label',document.documentElement.lang==='pt-BR'?'Tabela com rolagem horizontal':'Horizontally scrollable table');
});
// Match translated heading positions when switching article language.
const languageLink=document.querySelector('.knowledge-page [data-language]');
if(languageLink){
  const headings=[...document.querySelectorAll('.kb-prose h2[id],.kb-prose h3[id]')];
  languageLink.addEventListener('click',()=>{
    let anchor;
    try { anchor=decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const position=headings.findIndex(h=>h.id===anchor);
    const destination=new URL(languageLink.href);
    if(position>=0) destination.searchParams.set('section',String(position));
    languageLink.href=destination.href;
  });
  const url=new URL(location.href), section=url.searchParams.get('section');
  if(section!==null && /^\d+$/.test(section) && headings[Number(section)]){
    const heading=headings[Number(section)];
    url.searchParams.delete('section');url.hash=heading.id;
    history.replaceState(null,'',url);heading.scrollIntoView();
  }
}
const tocLinks=[...document.querySelectorAll('.kb-toc a[href^="#"]')];
if(tocLinks.length && 'IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    const entry=entries.find(e=>e.isIntersecting);
    if(!entry)return;
    tocLinks.forEach(link=>{if(link.hash==='#'+entry.target.id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
  },{rootMargin:'-100px 0px -55% 0px'});
  tocLinks.forEach(link=>{const target=document.getElementById(decodeURIComponent(link.hash.slice(1)));if(target)observer.observe(target);});
  addEventListener('pagehide',()=>observer.disconnect(),{once:true});
}
