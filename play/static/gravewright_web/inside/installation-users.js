/** Settings > Users: every account of the installation, changed by its owner. */
import { confirmRemoval, openFormModal, showError } from '/static/gravewright_table/form-modal.js';

const normalize = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

export function matches(user, query) {
  return normalize(`${user.name} ${user.email} ${user.tables.join(' ')}`).includes(normalize(query.trim()));
}

export function installationUsers(root, http, translate, listen) {
  const list = root.querySelector('[data-users]'), search = root.querySelector('[data-user-search]');
  const empty = root.querySelector('[data-users-empty]'), template = root.querySelector('template:not([id])');
  const language = document.documentElement.lang || undefined;
  let users = [], busy = false;

  async function send(path, body) {
    try { users = await http.post(path, body); } catch (error) { throw new Error(translate(error.message)); }
    render();
  }
  const change = (user, action, body = {}) => send(`/api/admin/users/${user.id}/${action}`, body);

  function state(user) {
    if (user.blocked) return translate('Blocked');
    if (user.online) return translate('Online');
    return user.lastLogin ? translate('Last sign-in: {date}', { date: new Date(user.lastLogin).toLocaleString(language, { dateStyle: 'short', timeStyle: 'short' }) })
      : translate('Never signed in');
  }

  function form(title, fields, save, { owner, submitLabel, key }) {
    const modal = openFormModal(title, fields, element => save(Object.fromEntries(new FormData(element))), { key, submitLabel, nested: true, owner });
    modal.classList.add('account-modal');
    for (const input of modal.querySelectorAll('input')) {
      input.autocomplete = input.type === 'password' ? 'new-password' : 'off';
      if (input.name === 'name') { input.minLength = 2; input.maxLength = 80; }
      if (input.type === 'password') { input.minLength = 12; input.maxLength = 256; }
    }
    modal.querySelector('input').focus();
  }
  const identity = user => [{ name: 'name', label: translate('Name'), value: user?.name, required: true },
    { name: 'email', label: translate('Email'), type: 'email', value: user?.email, required: true }];
  const password = label => ({ name: 'password', label: translate(label), type: 'password', required: true });

  const actions = {
    edit: (user, owner) => form(translate('Edit account'), identity(user), body => change(user, 'edit', body), { owner, key: 'account-edit' }),
    password: (user, owner) => form(`${translate('New password')}: ${user.name}`, [password('New password')],
      body => change(user, 'password', body), { owner, key: 'account-password' }),
    async block(user, owner) {
      if (busy) return;
      busy = true;
      try { await change(user, user.blocked ? 'unblock' : 'block'); } catch (error) { showError(error.message, { owner }); } finally { busy = false; }
    },
    delete: (user, owner) => confirmRemoval({ title: 'Delete account', name: user.name, key: 'account-delete', owner,
      text: 'This person leaves every table. Sheets and messages stay.', action: () => change(user, 'delete') }),
  };

  function row(user) {
    const line = template.content.firstElementChild.cloneNode(true);
    line.dataset.userId = user.id;
    line.classList.toggle('installation-users__row--blocked', user.blocked);
    line.classList.toggle('installation-users__row--online', user.online);
    line.querySelector('[data-name]').textContent = user.name;
    line.querySelector('[data-email]').textContent = user.email;
    line.querySelector('[data-state]').textContent = state(user);
    const tables = line.querySelector('[data-tables]');
    if (user.tables.length) { tables.textContent = user.tables.join(', '); tables.setAttribute('translate', 'no'); }
    else tables.textContent = translate('No tables');
    const controls = line.querySelector('.installation-users__actions');
    if (user.protected) { controls.textContent = translate(user.owner ? 'Owner' : 'Server administrator'); return line; }
    const block = controls.querySelector('[data-user-action=block]');
    block.setAttribute('aria-pressed', String(user.blocked));
    if (user.blocked) { block.title = translate('Unblock'); block.setAttribute('aria-label', block.title); }
    for (const button of controls.querySelectorAll('button')) button.onclick = () => actions[button.dataset.userAction](user, button);
    return line;
  }

  function render() {
    // The list is replaced; keep the keyboard on the control that was used.
    const active = list.contains(document.activeElement) ? document.activeElement : null;
    const id = active?.closest('[data-user-id]')?.dataset.userId, action = active?.dataset.userAction;
    const shown = users.filter(user => matches(user, search.value));
    list.replaceChildren(...shown.map(row));
    empty.hidden = shown.length > 0;
    if (id) list.querySelector(`[data-user-id="${id}"] [data-user-action="${action}"]`)?.focus();
  }

  search.addEventListener('input', render, listen);
  root.querySelector('[data-user-create]').addEventListener('click', event => form(translate('Create account'),
    [...identity(), password('Password')], body => send('/api/admin/users', body),
    { owner: event.currentTarget, submitLabel: translate('Create'), key: 'account-create' }), listen);
  return {
    async load() {
      try { users = await http.get('/api/admin/users'); render(); } catch (error) { showError(translate(error.message), { owner: root }); }
    },
  };
}
