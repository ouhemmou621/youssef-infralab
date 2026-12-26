const projects=window.portfolioProjects || [];
const descriptionsFr={
ospf:['Un lab personnel sur le routage OSPF et les topologies multi-routeurs.','Concepts de routage OSPF et documentation de la topologie.','Routage'],
hsrp:['Un lab consacré à la redondance des passerelles.','Redondance des passerelles et documentation du lab.','Disponibilité'],
mpls:['Un lab personnel sur l’architecture des réseaux MPLS.','Concepts MPLS et documentation de la topologie.','Transport'],
vrf:['Un lab sur les instances de routage distinctes dans une infrastructure partagée.','Concepts VRF et documentation des instances de routage.','Routage virtuel']};
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;};
function content(p){const f=currentLanguage==='fr' && descriptionsFr[p.id];if(f)return {...p,description:f[0],focus:f[1],category:f[2]};return currentLanguage==='fr'?{...p,name:p.nameFr||p.name,description:p.descriptionFr||p.description,focus:p.focusFr||p.focus,category:p.categoryFr||p.category}:p;}
function artwork(p,i){
 const box=el('div','card-art art-'+(i%4));
 if(p.image && (/^data:image\/(png|jpeg|webp);base64,/.test(p.image)||/^project-[a-z0-9-]+\.(jpg|png|webp)$/.test(p.image))){const img=el('img');img.src=p.image;img.alt=p.name;img.loading='lazy';box.classList.add('has-image');box.append(img);return box;}
 const ns='http://www.w3.org/2000/svg';const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 300 110');svg.setAttribute('aria-hidden','true');
 const paths=['M150 24V44H66V69 M150 44H234V69','M66 69H234','M66 69V90H30 M234 69V90H270'];
 paths.forEach(d=>{const n=document.createElementNS(ns,'path');n.setAttribute('d',d);n.setAttribute('fill','none');n.setAttribute('stroke','currentColor');n.setAttribute('stroke-width','1.5');svg.append(n);});
 [[150,24],[66,69],[234,69]].forEach(([x,y])=>{const n=document.createElementNS(ns,'rect');Object.entries({x:x-22,y:y-10,width:44,height:20,rx:5,fill:'#16273e',stroke:'currentColor','stroke-width':1.5}).forEach(([k,v])=>n.setAttribute(k,v));svg.append(n);});
 box.append(svg);return box;
}
function render(){
 const cards=document.querySelector('#project-cards'),details=document.querySelector('#project-details');
 const query=(document.querySelector('#search')?.value||'').toLowerCase().trim();
 const platform=document.querySelector('#platform-filter')?.value||'';
 const filtered=projects.map(content).filter(p=>(!query||[p.name,p.category,p.description,p.platform].join(' ').toLowerCase().includes(query))&&(!platform||(p.platform||'Other')===platform));
 if(cards){cards.replaceChildren();filtered.slice(0,4).forEach((p,i)=>{
  const card=el('a','project-tile');card.href='projects.html#'+encodeURIComponent(p.id);
  const body=el('div','tile-body');body.append(el('div','tile-meta',(p.platform||'NETWORK LAB')+' · '+String(i+1).padStart(2,'0')),el('h3','',p.name),el('p','',p.description),el('span','pill',p.category));
  card.append(artwork(p,i),body);cards.append(card);
 });}
 if(details){details.replaceChildren();if(!filtered.length)details.append(el('p','empty',currentLanguage==='fr'?'Aucun projet trouvé.':'No projects found.'));
 filtered.forEach((p,i)=>{const card=el('article','project-detail');card.id=p.id;
 const body=el('div','detail-body');body.append(el('div','tile-meta',(p.platform||'NETWORK LAB')+' · '+p.category),el('h2','',p.name),el('p','',p.description),el('p','sub',p.focus));
 const study=caseStudies[p.id]?.[currentLanguage];
 if(study){const section=el('dl','case-study');['caseGoal','caseApproach','caseOutput'].forEach((key,j)=>{section.append(el('dt','',tr(key)),el('dd','',study[j]));});body.append(section);}
 if(p.url && /^https?:\/\//i.test(p.url)){const a=el('a','inline-link',tr(p.url.includes('linkedin.com/')?'linkedinPost':'view'));a.href=p.url;a.target='_blank';a.rel='noopener noreferrer';body.append(a);}
 if(p.image && (/^project-[a-z0-9-]+\.(jpg|png|webp)$/.test(p.image)||/^data:image\/(png|jpeg|webp);base64,/.test(p.image))){const b=el('button','inline-link image-link',tr('diagram'));b.type='button';b.onclick=()=>openDiagram(p.image,p.name);body.append(b);}
 card.append(artwork(p,i),body);details.append(card);});}
}
document.addEventListener('languagechange',render);
document.querySelector('#search')?.addEventListener('input',render);
document.querySelector('#platform-filter')?.addEventListener('change',render);
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#navigation');
toggle?.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open);});
nav?.addEventListener('click',e=>{if(e.target.closest('a')){toggle.setAttribute('aria-expanded','false');nav.classList.remove('open');}});
render();
