'use strict';

const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const menu = $('#menu');
const nav = $('#nav');
const viewer = $('#viewer');
const projects = all('.projects article');
const filters = all('[data-filter]');
const more = $('#more');
const downloads = { es: 'Kevin-ES.pdf', en: 'Kevin-EN.pdf' };
let filter = '0';
let expanded = false;
let currentProject;
let activeLanguage;

function tr(es, en) {
  return activeLanguage === 'es' ? es : en;
}

function setLanguage(lang) {
  activeLanguage = lang === 'en' ? 'en' : 'es';
  document.documentElement.lang = activeLanguage;
  $(".filters").setAttribute("aria-label", tr("Filtro de proyectos", "Filter projects"));
  document.title = 'Kevin Cacarin Cumbal | ' + tr('Ingeniero mecánico', 'Mechanical engineer') + ' · PMP®';
  all('[data-language]').forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.language === activeLanguage);
  });
  all('.download').forEach(link => {
    link.href = downloads[activeLanguage];
    link.download = 'Kevin-Cacarin-CV-' + activeLanguage.toUpperCase() + '.pdf';
  });
  updateMore();
  $('.status').textContent = '';
}

let savedLanguage;
try { savedLanguage = localStorage.getItem('kevin-cv-lang'); } catch {}
setLanguage(savedLanguage);
all('[data-language]').forEach(button => button.addEventListener('click', () => {
  setLanguage(button.dataset.language);
  try { localStorage.setItem('kevin-cv-lang', activeLanguage); } catch {}
}));

// Menú móvil y sección actual
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.addEventListener('click', () => {
  setMenu(!nav.classList.contains('open'));
  if (nav.classList.contains('open')) nav.querySelector('a').focus();
});
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('.top')) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(max-width:760px)').addEventListener('change', () => setMenu(false));
const links = all('nav a');
const sections = links.map(link => $(link.hash));
let lastSection = -1;
function highlight() {
  const marker = $('.top').offsetHeight + Math.min(innerHeight * .24, 190);
  let i = 0;
  sections.forEach((section, n) => {
    if (section.getBoundingClientRect().top <= marker) i = n;
  });
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 3) i = sections.length - 1;
  if (i === lastSection) return;
  lastSection = i;
  links.forEach((link, n) => {
    if (n === i) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlight, { passive: true });
window.addEventListener('resize', highlight);
window.addEventListener('load', highlight);

// La vista inicial muestra tres trabajos, con acceso a toda la colección.
function updateMore() {
  more.hidden = filter !== '0';
  more.parentElement.hidden = more.hidden;
  more.setAttribute('aria-expanded', expanded);
  more.querySelector('[lang=es]').textContent = expanded ? 'Mostrar menos' : 'Ver los ' + projects.length + ' proyectos';
  more.querySelector('[lang=en]').textContent = expanded ? 'Show fewer' : 'View all ' + projects.length + ' projects';
}
function renderProjects() {
  projects.forEach((project, i) => {
    project.hidden = filter === '0' ? !expanded && i >= 3 : project.dataset.group !== filter;
  });
  filters.forEach(button => button.setAttribute('aria-pressed', button.dataset.filter === filter));
  updateMore();
  highlight();
}
filters.forEach(button => button.addEventListener('click', () => {
  filter = button.dataset.filter;
  expanded = false;
  renderProjects();
}));
more.addEventListener('click', () => {
  expanded = !expanded;
  renderProjects();
  if (expanded) {
    projects[3].querySelector('button').focus({ preventScroll:true });
    projects[3].scrollIntoView({block:'nearest'});
  } else {
    $('#proyectos').scrollIntoView();
    filters[0].focus({preventScroll:true});
  }
});
renderProjects();

// Fichas de los proyectos
function selection() {
  return projects.filter(item => filter === '0' || item.dataset.group === filter);
}
function displayProject(item) {
  currentProject = item;
  const selected = selection();
  $('#number').textContent = (selected.indexOf(item) + 1) + ' / ' + selected.length;
  const title = document.createElement('h2');
  title.id = 'project-name';
  title.innerHTML = item.querySelector('.project-title span:lang(' + activeLanguage + ')').innerHTML;
  const image = item.querySelector('img').cloneNode(true);
  image.loading = 'eager';
  image.alt = title.textContent;
  const info = item.querySelector('.project-info').cloneNode(true);
  $('#project-content').replaceChildren(image, item.querySelector('.category').cloneNode(true), title, ...info.children);
  if (!viewer.open) viewer.showModal();
  viewer.scrollTop = 0;
}
projects.forEach(item => item.querySelector('button').addEventListener('click', () => displayProject(item)));
function moveProject(direction) {
  const selected = selection();
  displayProject(selected[(selected.indexOf(currentProject) + direction + selected.length) % selected.length]);
}
$('#previous').addEventListener('click', () => moveProject(-1));
$('#next').addEventListener('click', () => moveProject(1));
$('#close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', e => {
  const rect = viewer.getBoundingClientRect();
  if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) viewer.close();
});
viewer.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') moveProject(1);
  if (e.key === 'ArrowLeft') moveProject(-1);
});

// Contacto e impresión
let messageTimer;
$('#copy').addEventListener('click', async () => {
  const button = $('#copy');
  const address = $('.email a');
  let copied = false;
  try {
    await navigator.clipboard.writeText(address.textContent);
    copied = true;
  } catch {
    const range = document.createRange();
    range.selectNodeContents(address);
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    try { copied = document.execCommand('copy'); } catch {}
    if (copied) getSelection().removeAllRanges();
  }
  button.classList.toggle('copied', copied);
  $('.status').textContent = copied ? tr('Correo copiado','Email copied') : tr('Correo seleccionado para copiar','Email selected for copying');
  clearTimeout(messageTimer);
  messageTimer = setTimeout(() => {
    button.classList.remove('copied');
    $('.status').textContent = '';
  }, 2300);
});
$('.print').addEventListener('click', () => window.print());
let collapsed = [];
window.addEventListener('beforeprint', () => {
  collapsed = all('.role:not([open])');
  collapsed.forEach(el => el.open = true);
});
window.addEventListener('afterprint', () => collapsed.forEach(el => el.open = false));
