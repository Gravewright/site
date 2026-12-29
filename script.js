// Progressive enhancement: content, captures and language links work without JavaScript.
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

// Each text of a showcase links to its capture. Wide screens show the capture in
// place; without JavaScript and on narrow screens the link opens the full image.
const wide = matchMedia('(min-width: 901px)');
document.querySelectorAll('[data-showcase]').forEach(showcase => {
  const links = [...showcase.querySelectorAll('[data-shot]')];
  const frames = [...showcase.querySelectorAll('.media-frame')];
  let animation;
  function select(index, animate = false) {
    animation?.cancel();
    links.forEach((link, i) => {
      link.closest('.shot-item').classList.toggle('is-active', i === index);
      if (i === index) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
      frames[i].classList.toggle('is-idle', i !== index);
    });
    if (animate && !motion.matches) {
      animation = frames[index].animate([{opacity:0}, {opacity:1}], {duration:180, easing:'cubic-bezier(.23,1,.32,1)'});
    }
  }
  links.forEach((link, i) => link.addEventListener('click', event => {
    if (!wide.matches || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    select(i, event.detail > 0);
  }));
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
