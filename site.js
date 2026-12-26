const projects = window.portfolioProjects || [];
const element = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};
const cards = document.querySelector('#project-cards');
if (cards) projects.forEach((p, i) => {
  const card = element('a', 'project-card');
  card.href = 'projects.html#' + encodeURIComponent(p.id);
  const top = element('div', 'card-top');
  top.append(element('span', 'micro', 'LAB ' + String(i+1).padStart(2,'0')), element('span','card-arrow','↗'));
  card.append(top, element('h3','',p.name), element('p','',p.description), element('span','tag',p.category));
  cards.append(card);
});
const details = document.querySelector('#project-details');
if (details) projects.forEach((p,i) => {
  const card = element('article','detail-card');
  card.id = p.id;
  card.append(element('div','eyebrow','LAB '+String(i+1).padStart(2,'0')+' / '+p.category),element('h2','',p.name),element('p','',p.description),element('p','muted',p.focus));
  if (p.url && /^https?:\/\//i.test(p.url)) {
    const link = element('a','text-link','View project ↗');
    link.href = p.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    card.append(link);
  }
  details.append(card);
});
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
toggle?.addEventListener('click', () => { const open = toggle.getAttribute('aria-expanded') === 'true'; toggle.setAttribute('aria-expanded', String(!open)); nav.classList.toggle('open', !open); });
nav?.addEventListener('click', e => { if (e.target.closest('a')) { toggle.setAttribute('aria-expanded','false'); nav.classList.remove('open'); } });
