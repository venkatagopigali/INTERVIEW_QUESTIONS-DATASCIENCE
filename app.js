// ---------- Section metadata ----------
const SECTIONS = [
  { key: 'python',  name: 'Python',      ico: 'PY' },
  { key: 'sql',     name: 'SQL',         ico: 'DB' },
  { key: 'excel',   name: 'Excel',       ico: 'XL' },
  { key: 'powerbi', name: 'Power BI',    ico: 'PB' },
  { key: 'ml',      name: 'Machine Learning', ico: 'ML' },
  { key: 'nlp',     name: 'NLP',         ico: 'NL' },
  { key: 'dl',      name: 'Deep Learning', ico: 'DL' },
  { key: 'stats',   name: 'Statistics',  ico: 'ST' },
];

const DIFFS = [
  { key: 'all',     label: 'All' },
  { key: 'easy',    label: 'Easy' },
  { key: 'medium',  label: 'Medium' },
  { key: 'hard',    label: 'Hard' },
  { key: 'problem', label: 'Problem Solving' },
];

let state = {
  section: 'python',
  diff: 'all',
  search: '',
  reviewed: {}, // id -> true
};

// ---------- Persistence ----------
function loadReviewed(){
  try {
    const raw = localStorage.getItem('prep_reviewed');
    state.reviewed = raw ? JSON.parse(raw) : {};
  } catch(e){ state.reviewed = {}; }
}
function saveReviewed(){
  try { localStorage.setItem('prep_reviewed', JSON.stringify(state.reviewed)); } catch(e){}
}

// ---------- Sidebar ----------
function renderSidebar(){
  const sidebar = document.getElementById('sidebar');
  const totalAll = SECTIONS.reduce((s, sec) => s + (DATA[sec.key]||[]).length, 0);
  const reviewedAll = Object.keys(state.reviewed).filter(k => state.reviewed[k]).length;

  let html = `
    <div class="brand">
      <div class="tag">// interview_prep.exe</div>
      <h1>data<span>::</span>drills</h1>
      <p>${totalAll} interview questions across 8 sections. Search, drill, mark reviewed.</p>
    </div>
    <ul class="nav-list">`;

  SECTIONS.forEach(sec => {
    const items = DATA[sec.key] || [];
    const active = state.section === sec.key ? 'active' : '';
    html += `
      <li class="nav-item ${active}" data-section="${sec.key}">
        <div class="ni-left">
          <div class="ico">${sec.ico}</div>
          <div class="name">${sec.name}</div>
        </div>
        <div class="count">${items.length}</div>
      </li>`;
  });

  html += `</ul>
    <div class="sidebar-foot">
      ${reviewedAll} / ${totalAll} reviewed<br>
      progress saved locally
    </div>`;

  sidebar.innerHTML = html;

  sidebar.querySelectorAll('.nav-item').forEach(el => {
    el.addEventListener('click', () => {
      state.section = el.dataset.section;
      state.diff = 'all';
      state.search = '';
      document.getElementById('searchInput').value = '';
      document.getElementById('sidebar').classList.remove('open');
      render();
    });
  });
}

// ---------- Stats row ----------
function renderStats(){
  const row = document.getElementById('statsRow');
  const items = DATA[state.section] || [];
  const counts = { easy:0, medium:0, hard:0, problem:0 };
  items.forEach(it => counts[it.difficulty]++);
  const colors = { easy:'var(--easy)', medium:'var(--medium)', hard:'var(--hard)', problem:'var(--ps)' };
  row.innerHTML = Object.keys(counts).map(k =>
    `<div class="stat"><span class="dot" style="background:${colors[k]}"></span>${k}: <b>${counts[k]}</b></div>`
  ).join('') + `<div class="stat">total: <b>${items.length}</b></div>`;
}

// ---------- Content ----------
function matchesSearch(item, term){
  if (!term) return true;
  const hay = (item.q + ' ' + item.a).toLowerCase();
  return hay.includes(term.toLowerCase());
}

function render(){
  renderSidebar();
  renderStats();

  const sec = SECTIONS.find(s => s.key === state.section);
  const allItems = DATA[state.section] || [];
  const counts = { all: allItems.length, easy:0, medium:0, hard:0, problem:0 };
  allItems.forEach(it => counts[it.difficulty]++);

  let filtered = allItems.filter(it => (state.diff === 'all' || it.difficulty === state.diff) && matchesSearch(it, state.search));

  const content = document.getElementById('content');
  let html = `
    <div class="section-head">
      <div class="eyebrow">section ${SECTIONS.findIndex(s=>s.key===state.section)+1} / ${SECTIONS.length}</div>
      <h2>${sec.name}</h2>
      <p>Most-asked ${sec.name} interview questions, split by difficulty, plus dedicated problem-solving drills. Click a card to expand the answer.</p>
    </div>
    <div class="tabs">`;

  DIFFS.forEach(d => {
    const active = state.diff === d.key ? 'active' : '';
    html += `<div class="tab-btn ${active}" data-diff="${d.key}">${d.label} <span class="n">${counts[d.key]}</span></div>`;
  });

  html += `</div><div class="qlist">`;

  if (filtered.length === 0){
    html += `<div class="empty">$ no results — try a different search term or tab</div>`;
  } else {
    filtered.forEach(it => {
      const reviewed = state.reviewed[it.id] ? 'reviewed' : '';
      html += `
        <div class="qcard ${reviewed}" data-id="${it.id}">
          <div class="qhead">
            <div class="id">${it.id}</div>
            <div class="qtext">${it.q}</div>
            <div class="badge ${it.difficulty}">${it.difficulty === 'problem' ? 'Problem' : it.difficulty}</div>
            <div class="chev">▸</div>
          </div>
          <div class="qbody">
            <div class="ans">${it.a}</div>
            ${it.code ? `<pre>${escapeHtml(it.code)}</pre>` : ''}
            <button class="mark-btn ${state.reviewed[it.id] ? 'done' : ''}" data-id="${it.id}">${state.reviewed[it.id] ? '✓ reviewed' : 'mark as reviewed'}</button>
          </div>
        </div>`;
    });
  }

  html += `</div>`;
  content.innerHTML = html;

  // bind tab clicks
  content.querySelectorAll('.tab-btn').forEach(el => {
    el.addEventListener('click', () => {
      state.diff = el.dataset.diff;
      render();
    });
  });

  // bind card expand
  content.querySelectorAll('.qhead').forEach(el => {
    el.addEventListener('click', () => {
      el.closest('.qcard').classList.toggle('open');
    });
  });

  // bind mark reviewed
  content.querySelectorAll('.mark-btn').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = el.dataset.id;
      state.reviewed[id] = !state.reviewed[id];
      saveReviewed();
      render();
      // re-open the card that was just toggled
      const card = document.querySelector(`.qcard[data-id="${id}"]`);
      if (card) card.classList.add('open');
    });
  });
}

function escapeHtml(str){
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// ---------- Search ----------
document.addEventListener('DOMContentLoaded', () => {
  loadReviewed();
  render();

  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('input', (e) => {
    state.search = e.target.value;
    // if searching, search across current section only, but also let user know if 0 results
    render();
  });

  document.getElementById('menuBtn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
  });
});
