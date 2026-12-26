const storageKey = 'youssef-it-project-drafts-v1';
let items;
try { items = JSON.parse(localStorage.getItem(storageKey)) || structuredClone(window.portfolioProjects || []); }
catch { items = structuredClone(window.portfolioProjects || []); }
let editing = null;
const fields = ['name','category','description','focus','url'];
const form = document.querySelector('#project-form');
const status = document.querySelector('#status');
function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(items)); status.textContent = 'Brouillon enregistré dans ce navigateur.'; }
  catch { status.textContent = 'Stockage local indisponible. Exporte le fichier avant de fermer.'; }
}
function reset() {
  editing = null; form.reset();
  document.querySelector('#form-title').textContent = 'Ajouter un projet';
  document.querySelector('#cancel').hidden = true;
}
function render() {
  const list = document.querySelector('#admin-list'); list.replaceChildren();
  if (!items.length) { list.textContent = 'Aucun projet.'; return; }
  items.forEach(p => {
    const row = document.createElement('div'); row.className = 'admin-row';
    const title = document.createElement('strong'); title.textContent = p.name;
    const edit = document.createElement('button'); edit.type='button'; edit.textContent='Modifier';
    edit.onclick = () => { editing=p.id; fields.forEach(k => document.getElementById(k).value=p[k]||''); document.querySelector('#form-title').textContent='Modifier le projet'; document.querySelector('#cancel').hidden=false; document.querySelector('#name').focus(); };
    const remove = document.createElement('button'); remove.type='button'; remove.textContent='Supprimer';
    remove.onclick = () => { if (confirm('Supprimer ce projet du brouillon ?')) { items=items.filter(x=>x.id!==p.id); if(editing===p.id) reset(); save(); render(); } };
    row.append(title,edit,remove); list.append(row);
  });
}
form.addEventListener('submit', e => {
  e.preventDefault();
  const p = Object.fromEntries(fields.map(k=>[k,document.getElementById(k).value.trim()]));
  p.id = editing || ('project-' + Date.now().toString(36));
  if (editing) items=items.map(x=>x.id===editing?p:x); else items.push(p);
  save(); reset(); render();
});
document.querySelector('#cancel').onclick = reset;
document.querySelector('#export').onclick = () => {
  const blob = new Blob(['window.portfolioProjects = '+JSON.stringify(items,null,2)+';\n'], {type:'text/javascript'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href=url; a.download='projects-data.js'; a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  status.textContent='Fichier exporté. Remplace projects-data.js sur GitHub pour publier.';
};
render();
document.querySelector('#copy').onclick = async () => {
  const code = 'window.portfolioProjects = '+JSON.stringify(items,null,2)+';\n';
  try {
    await navigator.clipboard.writeText(code);
    status.textContent='Code copié. Colle-le dans projects-data.js sur GitHub.';
  } catch {
    const box=document.querySelector('#code-fallback'); box.hidden=false; box.value=code; box.focus(); box.select();
    status.textContent='Copie le code sélectionné et colle-le dans projects-data.js.';
  }
};
