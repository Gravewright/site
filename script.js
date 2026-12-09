// Progressive enhancement: content, language links and FAQ work without JavaScript.
document.documentElement.classList.replace('no-js', 'js');
const header = document.querySelector('[data-header]');
const toggle = document.querySelector('[data-menu-toggle]');
const nav = document.querySelector('[data-nav]');
const mobile = matchMedia('(max-width: 1100px)');
const motion = matchMedia('(prefers-reduced-motion: reduce)');

function setMenu(open, restoreFocus = false) {
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
  nav.inert = mobile.matches && !open;
  header.classList.toggle('menu-visible', open);
  if (restoreFocus) toggle.focus();
}
setMenu(false);
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
mobile.addEventListener('change', () => setMenu(false));
nav.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') setMenu(false, true);
});
document.addEventListener('click', event => {
  if (!header.contains(event.target)) setMenu(false);
});
header.addEventListener('focusout', () => {
  requestAnimationFrame(() => { if (!header.contains(document.activeElement)) setMenu(false); });
});
const updateHeader = () => header.classList.toggle('is-scrolled', scrollY > 18);
addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

// Keep the reader at the same section when changing language.
document.querySelector('[data-language]').addEventListener('click', event => {
  // Knowledge headings are translated and can have different anchor names.
  if (location.hash && !document.body.classList.contains('knowledge-page')) event.currentTarget.hash = location.hash;
});

// Keyboard actions stay instant; pointer feedback uses the shared motion tokens.
document.addEventListener('pointerdown', () => { document.documentElement.dataset.input = 'pointer'; }, {passive:true});
document.addEventListener('keydown', () => { document.documentElement.dataset.input = 'keyboard'; }, {capture:true});

// Both genuine demonstrations remain visible without JavaScript.
document.querySelectorAll('[data-media-switcher]').forEach(switcher => {
  const tablist = switcher.querySelector('[data-media-tabs]');
  const tabs = [...switcher.querySelectorAll('[data-media-tab]')];
  const panels = [...switcher.querySelectorAll('[data-media-panel]')];
  let animation;
  function select(index, animate = false) {
    animation?.cancel();
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
      if (i !== index) panels[i].querySelector('video')?.pause();
    });
    if (animate && !motion.matches && panels[index].animate) {
      animation = panels[index].animate([
        {opacity:0, transform:'translateY(4px)'}, {opacity:1, transform:'translateY(0)'},
      ], {duration:180, easing:'cubic-bezier(.23,1,.32,1)'});
    }
  }
  tablist.hidden = false;
  tablist.setAttribute('role','tablist');
  tabs.forEach((tab,i) => {
    tab.setAttribute('role','tab');
    panels[i].setAttribute('role','tabpanel');
    panels[i].setAttribute('aria-labelledby',tab.id);
    panels[i].tabIndex = 0;
    tab.addEventListener('click',event=>select(i,event.detail>0));
    tab.addEventListener('keydown',event=>{
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
      event.preventDefault();
      const target=event.key==='Home'?0:event.key==='End'?tabs.length-1:(i+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
      select(target); tabs[target].focus();
    });
  });
  motion.addEventListener('change',()=>{if(motion.matches) animation?.cancel();});
  select(0);
});

// Persistent ambient motion has explicit pause controls. Only visible sections
// run; offscreen/hidden sections retain their phase without rendering frames.
const atmospheres = [...document.querySelectorAll('[data-atmosphere]')];
if (atmospheres.length) {
  const visible = new WeakSet();
  const controls = [...document.querySelectorAll('[data-effects-toggle]')];
  let enabled = true;
  const pauseAll = () => atmospheres.forEach(element => element.removeAttribute('data-playing'));
  function update() {
    for (const element of atmospheres) {
      const playing = enabled && !motion.matches && !document.hidden && visible.has(element);
      if (motion.matches) element.removeAttribute('data-started');
      else if (playing) element.setAttribute('data-started', '');
      element.toggleAttribute('data-playing', playing);
    }
    controls.forEach(button => {
      button.hidden = motion.matches;
      button.textContent = enabled ? button.dataset.pauseLabel : button.dataset.resumeLabel;
    });
  }
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (isIntersecting) visible.add(target);
      else visible.delete(target);
    }
    update();
  }, {threshold: .15});
  atmospheres.forEach(element => observer.observe(element));
  controls.forEach(button => {
    button.addEventListener('click', () => { enabled = !enabled; update(); });
  });
  function connect() {
    document.addEventListener('visibilitychange', update);
    motion.addEventListener('change', update);
  }
  connect();
  update();
  addEventListener('pagehide', () => {
    pauseAll();
    observer.disconnect();
    document.removeEventListener('visibilitychange', update);
    motion.removeEventListener('change', update);
  });
  addEventListener('pageshow', event => {
    if (event.persisted) {
      atmospheres.forEach(element => observer.observe(element));
      connect();
      update();
    }
  });
}

let toastTimer;
// One finite illustration on arrival, then explicit turns. CSS transitions
// retarget from their current positions even when a turn interrupts another.
document.querySelectorAll('[data-tabletop]').forEach(scene => {
  const button = scene.querySelector('[data-play-turn]');
  const die = scene.querySelector('[data-die-shape]');
  let turn = 0;
  let rotation = 0;
  let entered = false;
  scene.querySelector('.tabletop-controls').hidden = false;
  function play(instant, announce) {
    scene.toggleAttribute('data-instant', instant);
    scene.dataset.formation = scene.dataset.formation === 'advance' ? 'return' : 'advance';
    rotation += 360;
    die.style.transform = `rotate(${rotation}deg)`;
    if (announce) {
      const roll = Math.floor(Math.random() * 20) + 1;
      scene.querySelector('[data-die-value]').textContent = roll;
      scene.querySelector('[data-turn-result]').textContent = scene.dataset.result
        .replace('{turn}', ++turn).replace('{roll}', roll);
    }
  }
  const observer = new IntersectionObserver(entries => {
    const visible = entries.some(entry => entry.isIntersecting);
    if (visible && !entered) {
      entered = true;
      play(motion.matches || document.documentElement.dataset.input === 'keyboard', false);
    } else if (!visible) {
      // Finish ongoing movement outside the viewport; never restart on re-entry.
      scene.setAttribute('data-instant', '');
    }
  }, {threshold: .45});
  observer.observe(scene);
  button.addEventListener('click', event => {
    entered = true;
    play(event.detail === 0 || motion.matches, true);
  });
  const settle = () => { if (document.hidden) scene.setAttribute('data-instant', ''); };
  document.addEventListener('visibilitychange', settle);
  addEventListener('pagehide', () => {
    observer.disconnect();
    document.removeEventListener('visibilitychange', settle);
  });
  addEventListener('pageshow', event => {
    if (event.persisted) {
      observer.observe(scene);
      document.addEventListener('visibilitychange', settle);
    }
  });
});

const labels = document.body.dataset;
document.querySelectorAll('[data-copy]').forEach(button => {
  let resetTimer;
  button.addEventListener('click', async () => {
    const code = document.querySelector(`[data-code="${button.dataset.copy}"]`);
    let message;
    try {
      await navigator.clipboard.writeText(code.textContent.trim());
      button.textContent = labels.copiedLabel;
      message = labels.copiedMessage;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = labels.selectedLabel;
      message = labels.selectedMessage;
    }
    const toast = document.querySelector('[data-toast]');
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    clearTimeout(resetTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
    resetTimer = setTimeout(() => { button.textContent = labels.copyLabel; }, 2600);
  });
});
