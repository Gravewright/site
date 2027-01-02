import { mountModal } from './modal.js';
import { confirmRemoval, modalText, openFormModal, showError } from './form-modal.js';
import { uiIcon } from './ui-icons.js';
const root=document.querySelector('#table-workspace'),campaign=root?.dataset.tableId,role=root?.dataset.detachedChat==='true'?null:root?.dataset.role;
async function request(path,data){const csrf=data===undefined?null:await(await fetch('/__gravewright/csrf')).json();const response=await fetch(`/api/containers/${campaign}/${path}`,{method:data===undefined?'GET':'POST',headers:csrf?{'Content-Type':'application/json',[csrf.header||'X-CSRF-Token']:csrf.token}:{},body:data===undefined?undefined:JSON.stringify(data)});const value=await response.json();if(!response.ok)throw Error(value.error||'Could not save the change.');return value;}
function modal(title) {
  const dialog = document.createElement('section');
  dialog.className = 'table-modal-window';
  dialog.dataset.movable = '';
  dialog.dataset.windowKey = 'campaign-control';
  const heading = document.createElement('header'), h = document.createElement('strong');
  heading.dataset.moveHandle = '';
  h.id = 'campaign-modal-' + crypto.randomUUID();
  h.textContent = title;
  dialog.setAttribute('aria-labelledby', h.id);
  const close = document.createElement('button');
  close.type = 'button'; close.dataset.close = ''; close.textContent = '\u00d7';
  close.setAttribute('aria-label', modalText('Close'));
  const body = document.createElement('div'), error = document.createElement('p'), footer = document.createElement('footer');
  body.className = 'table-modal-body';
  error.hidden = true; error.setAttribute('role', 'alert');
  heading.append(h, close); dialog.append(heading, body, error, footer);
  let busy = false;
  close.onclick = () => { if (!busy) dialog.close(); };
  function button(label, action) {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = label;
    b.onclick = async () => {
      if (busy) return;
      busy = true; error.hidden = true;
      for (const control of dialog.querySelectorAll('button')) control.disabled = true;
      try { await action(); }
      catch (e) { error.hidden = false; error.textContent = e.message; }
      finally {
        busy = false;
        for (const control of dialog.querySelectorAll('button')) control.disabled = false;
      }
    };
    footer.append(b); return b;
  }
  button(modalText('Close'), () => dialog.close());
  mountModal(dialog, {canClose: () => !busy});
  return {dialog, body, button};
}
root?.querySelector('[data-streamer-link]')?.addEventListener('click',async()=>{const view=modal('Streamer link');try{const link=await request('streamer-link',{}),input=document.createElement('textarea'),note=document.createElement('p');input.readOnly=true;input.value=link.url;input.setAttribute('aria-label','Read-only streamer link');note.textContent='Read-only access. This link expires in 24 hours. Revoking it also disconnects current viewers.';view.body.append(note,input);view.button('Copy link',()=>navigator.clipboard.writeText(link.url));}catch(e){view.body.textContent=e.message;}});
root?.querySelector('[data-streamer-revoke]')?.addEventListener('click', () => confirmRemoval({
  title: 'Revoke streamer link', text: 'Disconnect viewers and invalidate the current streamer link?', submitLabel: 'Revoke',
  action: () => request('streamer-link/revoke', {}),
}));
const reasons = {member_not_found: 'Participant not found.', character_not_found: 'Character not found or access denied.'};
const memberName = member => member.querySelector('strong').textContent;
const failed = error => Error(modalText(reasons[error.message] || 'Could not save the change.'));
function expel(member) {
  confirmRemoval({ title: 'Expel from table', name: memberName(member), text: 'Access to the table ends now.', submitLabel: 'Expel',
    action: () => request('members/ban', { user_id: member.dataset.memberId }).catch(error => { throw failed(error); }) });
}
/** What this player sends to the chat is signed by the sheet chosen here. */
async function linkSheet(member) {
  const path = `members/${member.dataset.memberId}/character`, name = memberName(member);
  try {
    const {actors, actorId} = await request(path);
    openFormModal(`${modalText('Link sheet')} \u00b7 ${name}`, [{name: 'actor', label: modalText('Character'), value: actorId || '',
      options: [{value: '', label: modalText('No character')}, ...actors.map(actor => ({value: actor.id, label: actor.name}))]}],
    form => request(path, {actor_id: form.elements.actor.value || null}).catch(error => { throw failed(error); }), {key: 'link-sheet'});
  } catch (error) { showError(failed(error).message); }
}
if (role === 'gm') root.addEventListener('gravewright:roster', ({target}) => {
  for (const member of target.querySelectorAll('[data-member-id]:not([data-member-role=gm])')) {
    const actions = document.createElement('span'); actions.className = 'game-roster__actions';
    for (const [label, glyph, action] of [...(member.dataset.memberRole === 'player' ? [['Link sheet', 'IdentificationCard', linkSheet]] : []),
      ['Expel from table', 'SignOut', expel]]) {
      const button = document.createElement('button'); button.type = 'button'; button.title = modalText(label);
      button.setAttribute('aria-label', `${modalText(label)}: ${memberName(member)}`);
      button.append(uiIcon(glyph) || modalText(label)); button.onclick = () => action(member); actions.append(button);
    }
    member.append(actions);
  }
});
if(role==='streamer'){
 root.dataset.readOnly='true';
 const style=document.createElement('style');style.textContent='[data-read-only="true"] .chat-panel__composer,[data-read-only="true"] [data-campaign-help]{display:none}';document.head.append(style);
}
