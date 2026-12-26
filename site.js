const projects = [
  { id: 'ospf', number: '01', name: 'OSPF Routing', category: 'Routing', description: 'A personal lab exploring OSPF routing and multi-router topologies.', focus: 'OSPF routing concepts and topology documentation.' },
  { id: 'hsrp', number: '02', name: 'HSRP Redundancy', category: 'Availability', description: 'A lab focused on first-hop redundancy and gateway availability.', focus: 'Gateway redundancy concepts and lab documentation.' },
  { id: 'mpls', number: '03', name: 'MPLS Networks', category: 'Transport', description: 'A personal lab covering MPLS network architecture.', focus: 'MPLS concepts and network topology documentation.' },
  { id: 'vrf', number: '04', name: 'VRF Routing', category: 'Virtual routing', description: 'A lab exploring separate routing instances in a shared infrastructure.', focus: 'VRF concepts and routing-instance documentation.' }
];
const cards = document.querySelector('#project-cards');
if (cards) cards.innerHTML = projects.map(p => `<a class="project-card" href="projects.html#${p.id}"><div class="card-top"><span class="micro">LAB ${p.number}</span><span class="card-arrow">↗</span></div><h3>${p.name}</h3><p>${p.description}</p><span class="tag">${p.category}</span></a>`).join('');
const details = document.querySelector('#project-details');
if (details) details.innerHTML = projects.map(p => `<article class="detail-card" id="${p.id}"><div class="eyebrow">LAB ${p.number} / ${p.category}</div><h2>${p.name}</h2><p>${p.description}</p><p class="muted">${p.focus}</p></article>`).join('');
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
toggle?.addEventListener('click', () => { const open = toggle.getAttribute('aria-expanded') === 'true'; toggle.setAttribute('aria-expanded', String(!open)); nav.classList.toggle('open', !open); });
nav?.addEventListener('click', e => { if (e.target.closest('a')) { toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); } });
