const storageKey='youssef-it-project-drafts-v1';
let items;try{items=JSON.parse(localStorage.getItem(storageKey))||structuredClone(window.portfolioProjects||[]);}catch{items=structuredClone(window.portfolioProjects||[]);}
let editing=null, imageData='', imageLoading=false;
const fields=['name','nameFr','category','categoryFr','platform','description','descriptionFr','focus','focusFr','url'];
const form=document.querySelector('#project-form'),status=document.querySelector('#status'),preview=document.querySelector('#image-preview'),clear=document.querySelector('#clear-image');
function message(key){status.textContent=tr(key);}
function persist(){try{localStorage.setItem(storageKey,JSON.stringify(items));message('local');}catch{message('storageError');}}
function showImage(){preview.hidden=!imageData;clear.hidden=!imageData;if(imageData)preview.src=imageData;else preview.removeAttribute('src');}
function reset(){editing=null;imageData='';form.reset();showImage();document.querySelector('#form-title').dataset.i18n='add';document.querySelector('#form-title').textContent=tr('add');document.querySelector('#cancel').hidden=true;}
function renderList(){
 const list=document.querySelector('#admin-list');list.replaceChildren();
 items.forEach(p=>{const row=document.createElement('div');row.className='admin-row';
 const title=document.createElement('strong');title.textContent=p.name;
 const edit=document.createElement('button');edit.type='button';edit.textContent=tr('modify');
 edit.onclick=()=>{editing=p.id;fields.forEach(k=>document.getElementById(k).value=p[k]||'');imageData=p.image||'';document.querySelector('#image').value='';showImage();document.querySelector('#form-title').dataset.i18n='edit';document.querySelector('#form-title').textContent=tr('edit');document.querySelector('#cancel').hidden=false;document.querySelector('#name').focus();};
 const del=document.createElement('button');del.type='button';del.textContent=tr('remove');
 del.onclick=()=>{if(confirm(tr('deleted'))){items=items.filter(x=>x.id!==p.id);if(editing===p.id)reset();persist();renderList();}};
 row.append(title,edit,del);list.append(row);});
}
document.querySelector('#image').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 if(!['image/png','image/jpeg','image/webp'].includes(file.type)){message('imageError');return;}
 imageLoading=true;
 try{
 const bitmap=await createImageBitmap(file);const canvas=document.createElement('canvas');
 let scale=Math.min(1,1400/bitmap.width,1000/bitmap.height),quality=.84,result='';
 for(let i=0;i<8;i++){canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);result=canvas.toDataURL('image/jpeg',quality);if(result.length<350000)break;scale*=.8;quality=Math.max(.55,quality-.06);}
 bitmap.close();imageData=result;showImage();
 }catch{message('imageError');}finally{imageLoading=false;}
};
clear.onclick=()=>{imageData='';document.querySelector('#image').value='';showImage();};
form.onsubmit=e=>{e.preventDefault();if(imageLoading)return;
 const p=Object.fromEntries(fields.map(k=>[k,document.getElementById(k).value.trim()]));
 p.id=editing||('project-'+Date.now().toString(36));if(imageData)p.image=imageData;
 if(editing)items=items.map(x=>x.id===editing?p:x);else items.unshift(p);
 persist();reset();renderList();
};
document.querySelector('#cancel').onclick=reset;
function code(){return 'window.portfolioProjects = '+JSON.stringify(items,null,2)+';\n';}
document.querySelector('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(code());message('copied');}catch{const b=document.querySelector('#code-fallback');b.hidden=false;b.value=code();b.focus();b.select();message('copyFallback');}};
document.querySelector('#export').onclick=()=>{const u=URL.createObjectURL(new Blob([code()],{type:'text/javascript'}));const a=document.createElement('a');a.href=u;a.download='projects-data.js';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);message('exported');};
document.addEventListener('languagechange',renderList);renderList();
