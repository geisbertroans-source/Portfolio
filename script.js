const categories = {
  featured: 'Featured',
  short: 'Short-form',
  ads: 'Ads',
  trailers: 'Trailers',
  motion: 'Motion graphics',
  clips: 'Stream clips',
  events: 'Events',
  school: 'School projects',
  all: 'All projects'
};

// Each video has a dedicated portfolio cover. The IDs identify the source videos.
const ae = 'After Effects';
const cc = 'CapCut';
const both = 'After Effects + CapCut';
const graded = 'CapCut · Color grading in After Effects';

const work = [
  { id: '1GDIPXfhChI', title: 'Meet Geis Sabater', type: 'short', duration: '0:42', vertical: true, featured: true },
  { id: 'g_DhFWBLQCQ', title: 'Ngipzo Dental EMR · 3D Teaser', type: 'motion', duration: '0:19', tools: ae, vertical: true, featured: true },
  { id: '2A-RAq0ovSY', title: 'Pop SNAX Around the World', type: 'ads', duration: '2:32', tools: both, vertical: true, featured: true },
  { id: 'DUXBuiUKBDU', title: 'The Philippines Under Occupation', type: 'trailers', duration: '3:09', tools: graded, featured: true,
    note: 'A WWII drama about the invasion of the Philippines and the abuse of Filipino women by occupying soldiers.' },
  { id: 'czvI6Q1nj2g', title: 'High-Ticket Sales Explained', type: 'short', duration: '0:57', tools: ae, vertical: true, featured: true,
    note: 'A motion graphics explainer about the sales skills behind a $10K to $25K monthly income goal.' },
  { id: '6xY6wLcHJAY', title: 'PCU Battle of the Bands', type: 'events', duration: '4:07', tools: both, featured: true },

  { id: 'jMH3wjTCQt4', title: 'Ngipzo Dental EMR · Full Showcase', type: 'motion', duration: '2:55', tools: ae },
  { id: 'ulqSxU-N9Co', title: 'My Bag · Kinetic Lyric Typography', type: 'motion', duration: '0:13', tools: ae, vertical: true },
  { id: '3ow5iQHfTRI', title: 'Climate Crisis · Time to Act', type: 'motion', duration: '0:20', tools: ae, vertical: true },
  { id: 'JJ8F1lPEFNs', title: 'Spotify Player Animation', type: 'motion', duration: '0:09', tools: ae, vertical: true },

  { id: 'i6MIycHae5A', title: 'What Does This Job Actually Do?', type: 'short', duration: '1:26', tools: ae, vertical: true },
  { id: '3qdmqJNOscI', title: 'Rethinking Traditional Education', type: 'short', duration: '0:25', tools: ae, vertical: true,
    note: 'A podcast clip about traditional education.' },
  { id: '8qaBkXwh0Cg', title: '3 Crypto Websites You Shouldn’t Know About', type: 'ads', duration: '0:32', tools: ae, vertical: true },
  { id: 'Li0AigCqzEc', title: 'A Founder’s Milestones', type: 'ads', duration: '0:42', tools: both, vertical: true },

  { id: 'xK_KV5KoKYA', title: 'The Long Walk · Trailer Parody', type: 'trailers', duration: '2:21', tools: both },
  { id: '7TqxUz9m1HQ', title: 'Big Brother Is Watching · Parody', type: 'trailers', duration: '2:40', tools: cc },
  { id: 'ZD3i6zNCWho', title: 'A Sibling’s Murder', type: 'trailers', duration: '2:04', tools: graded,
    note: 'A thriller about a killer who murders their own sibling.' },

  { id: 'l0bhl2TR6fA', title: 'PCU Founding Anniversary', type: 'events', duration: '1:14', tools: cc },
  { id: '_kyib2AWqzY', title: 'Hiraya at PCU', type: 'events', duration: '4:10', tools: cc },

  { id: 'RUXomVTvOTs', title: 'PATHFit Dance Music Video', type: 'school', duration: '3:31', tools: cc },
  { id: 'uIh0LqdmWRY', title: 'Love Song Parody · Music Video', type: 'school', duration: '4:45', tools: cc },
  { id: '4FLPAvRO24k', title: 'Why Choose ICT? · Course Promo', type: 'school', duration: '3:20', tools: both },
  { id: 'Ia30xeDbNsc', title: 'Why Study Vet Med at CvSU?', type: 'school', duration: '1:00', tools: cc },
  { id: '4VgJthIrI8c', title: 'The West Philippine Sea Explained', type: 'school', duration: '9:19', tools: ae,
    note: 'A motion graphics explainer about the West Philippine Sea.' },

  { id: 'FD8XpXZvA-w', title: 'Joe Bart Tries Pop SNAX · 02', type: 'clips', duration: '1:05', tools: cc, vertical: true, restricted: true },
  { id: '7UiEC_bpNYg', title: 'Joe Bart Tries Pop SNAX · 03', type: 'clips', duration: '1:25', tools: cc, vertical: true },
  { id: '-92T3YO7M1Y', title: 'Joe Bart Tries Pop SNAX · 04', type: 'clips', duration: '1:40', tools: cc, vertical: true, restricted: true }
];

const featured = work.filter(item => item.featured);
const byId = id => document.getElementById(id);
const youtube = item => 'https://www.youtube.com/watch?v=' + item.id;
const icon = name => '<svg aria-hidden="true"><use href="#' + name + '"/></svg>';
const canEmbed = ['http:', 'https:'].includes(location.protocol) && typeof byId('viewer').showModal === 'function';

const gallery = byId('gallery');
const filters = byId('filters');
const more = document.createElement('details');
more.className = 'more';
more.innerHTML = '<summary><span>More</span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 8 5 5 5-5"/></svg></summary><div></div>';
const extra = ['clips', 'events', 'school', 'all'];

for (const [key, label] of Object.entries(categories)) {
  const button = document.createElement('button');
  button.textContent = label;
  button.dataset.type = key;
  button.setAttribute('aria-controls', 'gallery');
  button.addEventListener('click', () => {
    select(key);
    if (extra.includes(key)) more.querySelector('summary').focus({ preventScroll: true });
  });
  (extra.includes(key) ? more.lastElementChild : filters).append(button);
}
filters.append(more);

document.addEventListener('click', event => {
  if (!more.contains(event.target)) more.open = false;
});
more.addEventListener('focusout', event => {
  if (event.relatedTarget && !more.contains(event.relatedTarget)) more.open = false;
});
more.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    more.open = false;
    more.querySelector('summary').focus();
  }
});

function card(item, list) {
  const link = document.createElement('a');
  link.className = 'project';
  link.href = youtube(item);
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.innerHTML = `
    <div class="preview">
      <img src="assets/thumbs/${item.id}.webp" width="1280" height="720" alt="" loading="lazy" decoding="async">
      <span class="play">${icon(item.restricted ? 'diagonal' : 'play')}</span>
      <span class="runtime">${item.duration}</span>
    </div>
    <div class="caption">
      <h3>${item.title}</h3>
      <p>${categories[item.type]}${item.tools ? ' · ' + item.tools : ''}${item.restricted ? ' · 18+ on YouTube' : ''}</p>
    </div>`;
  if (canEmbed && !item.restricted) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => openVideo(event, item, list));
  }
  return link;
}

const showAll = byId('all');
let active;
function select(type, sync = true) {
  active = type;
  const list = type === 'featured' ? featured : type === 'all' ? work : work.filter(item => item.type === type);
  filters.querySelectorAll('button').forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.type === type);
  });
  more.open = false;
  more.classList.toggle('selected', extra.includes(type));
  more.querySelector('summary span').textContent = extra.includes(type) ? categories[type] : 'More';
  gallery.replaceChildren(...list.map(item => card(item, list)));
  byId('result').textContent = categories[type] + ', ' + list.length + ' projects';
  showAll.hidden = false;
  showAll.innerHTML = type === 'all'
    ? 'Back to featured ' + icon('arrow')
    : 'View all ' + work.length + ' projects ' + icon('arrow');
  // A link copied after filtering takes a client directly to the relevant work.
  if (sync && /^https?:$/.test(location.protocol)) {
    const url = new URL(location.href);
    if (type === 'featured') url.searchParams.delete('work');
    else url.searchParams.set('work', type);
    url.hash = 'work';
    history.replaceState(null, '', url);
  }
}

function restoreFilter() {
  const key = new URLSearchParams(location.search).get('work');
  const type = Object.hasOwn(categories, key) ? key : 'featured';
  if (type !== active) select(type, false);
}
restoreFilter();
window.addEventListener('popstate', restoreFilter);
function jumpToGallery(event) {
  event.preventDefault();
  select(event.currentTarget === showAll && active === 'all' ? 'featured' : 'all');
  const target = active === 'all' ? more.querySelector('summary') : filters.querySelector('[aria-pressed="true"]');
  target.focus({ preventScroll: true });
  byId('work').scrollIntoView();
}
byId('browse').addEventListener('click', jumpToGallery);
showAll.addEventListener('click', jumpToGallery);

const viewer = byId('viewer');
const player = byId('player');
let playlist = [];
let index = 0;

function play(at) {
  index = (at + playlist.length) % playlist.length;
  const item = playlist[index];
  viewer.classList.toggle('portrait-video', Boolean(item.vertical));
  byId('project-title').textContent = item.title;
  byId('project-note').hidden = !item.note;
  byId('project-note').textContent = item.note || '';
  byId('position').textContent = (index + 1) + ' / ' + playlist.length;
  byId('playlist').hidden = playlist.length < 2;
  byId('external').href = youtube(item);

  const frame = document.createElement('iframe');
  frame.src = 'https://www.youtube-nocookie.com/embed/' + item.id + '?autoplay=1&rel=0&playsinline=1';
  frame.title = item.title + ' — edited by Geis Sabater';
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.allowFullscreen = true;
  player.replaceChildren(frame);
}

function openVideo(event, item, list) {
  if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
  event.preventDefault();
  playlist = list.filter(video => !video.restricted);
  play(playlist.indexOf(item));
  viewer.showModal();
}

const watch = byId('watch');
watch.href = youtube(featured[0]);
if (canEmbed) {
  watch.setAttribute('aria-haspopup', 'dialog');
  watch.addEventListener('click', event => openVideo(event, featured[0], featured));
} else {
  watch.target = '_blank';
  watch.rel = 'noopener noreferrer';
}
byId('dismiss').addEventListener('click', () => viewer.close());
byId('next').addEventListener('click', () => play(index + 1));
byId('prev').addEventListener('click', () => play(index - 1));
viewer.addEventListener('keydown', event => {
  if (playlist.length < 2) return;
  if (event.key === 'ArrowRight') play(index + 1);
  if (event.key === 'ArrowLeft') play(index - 1);
});
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
viewer.addEventListener('close', () => player.replaceChildren());

const menu = document.querySelector('.menu-toggle');
const nav = byId('nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.querySelector('.header').addEventListener('focusout', event => {
  if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
});

byId('year').textContent = new Date().getFullYear();
const copy = byId('copy');
const feedback = byId('feedback');
copy.hidden = false;
let timer;
copy.addEventListener('click', async () => {
  const email = byId('email');
  try {
    await navigator.clipboard.writeText(email.textContent.trim());
    feedback.textContent = 'Email copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(email.firstChild);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    feedback.textContent = 'Email selected. Use Copy to save it.';
  }
  clearTimeout(timer);
  timer = setTimeout(() => { feedback.textContent = ''; }, 3500);
});
