Object.assign(translations.en,{
 skills:'Technical skills',skillsIntro:'Tools and technologies used across my labs and field experience.',
 routingTitle:'Routing & switching',routingText:'Cisco networking, VLANs, OSPF, HSRP, EtherChannel and MPLS labs.',
 infraTitle:'Infrastructure & systems',infraText:'Windows Server, network equipment, endpoint support and infrastructure documentation.',
 fiberTitle:'Fiber & field work',fiberText:'FTTH surveys, GPS/GIS data checks, OTDR measurements and ONT provisioning support.',
 labTitle:'Lab environments',labText:'EVE-NG and Cisco Packet Tracer for topology design and connectivity validation.',
 certTitle:'Certification',certText:'Cisco Certified Network Associate (CCNA)',certNote:'Cisco networking certification',
 recruiter:'Recruiter quick access',recruiterText:'Interested in my profile? Download my CV or contact me directly about network and IT infrastructure roles.',
 hire:'Contact me',caseGoal:'Objective',caseApproach:'Design approach',caseOutput:'Lab outcome',
 diagram:'Explore diagram',diagramTitle:'Network diagram',zoomIn:'Zoom in',zoomOut:'Zoom out',resetZoom:'Reset zoom',close:'Close',
 projectFilter:'Filter by platform',noProjects:'No projects found.'
});
Object.assign(translations.fr,{
 skills:'Compétences techniques',skillsIntro:'Outils et technologies utilisés dans mes labs et mon expérience terrain.',
 routingTitle:'Routage et commutation',routingText:'Réseaux Cisco, VLAN, OSPF, HSRP, EtherChannel et labs MPLS.',
 infraTitle:'Infrastructure et systèmes',infraText:'Windows Server, équipements réseau, support des postes et documentation technique.',
 fiberTitle:'Fibre et terrain',fiberText:'Relevés FTTH, contrôle des données GPS/SIG, mesures OTDR et assistance au provisionnement ONT.',
 labTitle:'Environnements de lab',labText:'EVE-NG et Cisco Packet Tracer pour concevoir des topologies et valider la connectivité.',
 certTitle:'Certification',certText:'Cisco Certified Network Associate (CCNA)',certNote:'Certification réseau Cisco',
 recruiter:'Accès recruteur',recruiterText:'Mon profil vous intéresse ? Téléchargez mon CV ou contactez-moi pour un poste en réseaux et infrastructure IT.',
 hire:'Me contacter',caseGoal:'Objectif',caseApproach:'Approche de conception',caseOutput:'Résultat du lab',
 diagram:'Explorer le schéma',diagramTitle:'Schéma réseau',zoomIn:'Agrandir',zoomOut:'Réduire',resetZoom:'Réinitialiser',close:'Fermer',
 projectFilter:'Filtrer par plateforme',noProjects:'Aucun projet trouvé.'
});
const caseStudies={
 'multi-site':{
  en:['Connect two sites while keeping departmental networks separated.','Use redundant distribution, VLANs, EtherChannel and dynamic routing across the lab.','A documented two-site topology with connectivity checks between endpoints.'],
  fr:['Relier deux sites tout en séparant les réseaux des services.','Associer distribution redondante, VLAN, EtherChannel et routage dynamique.','Topologie multisite documentée avec vérifications de connectivité entre les postes.']
 },
 'mpls-core':{
  en:['Explore how an MPLS core connects two remote LANs.','Build a five-router core using OSPF as the underlying routing protocol and examine label forwarding.','A working lab topology with forwarding observations recorded in the original post.'],
  fr:['Explorer la liaison de deux LAN distants à travers un cœur MPLS.','Construire un cœur de cinq routeurs avec OSPF et observer la commutation des labels.','Topologie de lab fonctionnelle avec observations dans la publication originale.']
 },
 'hospital':{
  en:['Organize a hospital network across departments and two locations.','Use a hierarchical design with departmental VLANs, shared services and inter-site routing.','A Packet Tracer topology covering access, distribution, core and shared network services.'],
  fr:['Organiser le réseau d’un hôpital par service et sur deux sites.','Utiliser une architecture hiérarchique, des VLAN par service et le routage intersite.','Topologie Packet Tracer avec accès, distribution, cœur et services réseau partagés.']
 },
 'enterprise-voip':{
  en:['Bring voice and data together in a departmental network lab.','Separate voice and data VLANs and include IP telephony, centralized services and WAN links.','A documented Packet Tracer design showing the connected departments and voice infrastructure.'],
  fr:['Associer voix et données dans un lab réseau organisé par service.','Séparer les VLAN voix et données et intégrer la téléphonie IP, les services centralisés et les liens WAN.','Conception Packet Tracer documentée des services et de l’infrastructure téléphonique.']
 }
};
applyLanguage();
function openDiagram(src,title){
 let dialog=document.querySelector('#diagram-viewer');
 if(!dialog){
  dialog=document.createElement('dialog');dialog.id='diagram-viewer';dialog.className='diagram-viewer';
  dialog.innerHTML='<div class="viewer-head"><h2 id="viewer-title"></h2><button type="button" data-view="close"></button></div><div class="viewer-tools"><button type="button" data-view="out">−</button><span id="zoom-level">100%</span><button type="button" data-view="in">+</button><button type="button" data-view="reset"></button></div><div class="viewer-canvas"><img alt=""></div>';
  dialog.setAttribute('aria-labelledby','viewer-title');document.body.append(dialog);
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
 }
 const img=dialog.querySelector('img'),canvas=dialog.querySelector('.viewer-canvas');
 let zoom=1;
 const setZoom=n=>{zoom=Math.max(1,Math.min(4,n));img.style.width=(zoom*100)+'%';dialog.querySelector('#zoom-level').textContent=Math.round(zoom*100)+'%';dialog.querySelector('[data-view="out"]').disabled=zoom===1;dialog.querySelector('[data-view="in"]').disabled=zoom===4;};
 dialog.querySelector('#viewer-title').textContent=title;
 img.src=src;img.alt=title;
 for(const [action,key] of [['close','close'],['out','zoomOut'],['in','zoomIn'],['reset','resetZoom']]){
  const btn=dialog.querySelector('[data-view="'+action+'"]');btn.setAttribute('aria-label',tr(key));btn.title=tr(key);
  if(action==='close'||action==='reset')btn.textContent=tr(key);
  btn.onclick=()=>{if(action==='close')dialog.close();else if(action==='reset'){setZoom(1);canvas.scrollTo(0,0);}else setZoom(zoom+(action==='in'?.5:-.5));};
 }
 setZoom(1);canvas.scrollTo(0,0);dialog.showModal();
}
