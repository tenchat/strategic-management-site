const units = [
  {
    id: 'mindmap',
    group: '考前总览',
    badge: '思维导图·全书',
    title: '全书 XMind 导图（含课本口径）',
    file: 'unit/mindmap.html',
    icon: '🧠',
    stars: '★★★★★ 课本+PPT',
    core: true,
    desc: '融合课本与补充稿口径（870节点），标明新旧差异避坑，支持左右导图/逻辑图切换与背诵遮罩自测。'
  },
  {
    id: 'mindmap-unit',
    group: '考前总览',
    badge: '思维导图·Unit',
    title: '纯 Unit 课件 XMind 导图',
    file: 'unit/mindmap-unit.html',
    icon: '🗺️',
    stars: '★★★★★ 纯Unit详写',
    core: true,
    desc: '严格仅基于本站 unit 章节提炼（997节点：191个独立三级考点+754条四级详写），原汁原味对应各章课件。'
  },
  {
    id: '0',
    group: '考前总览',
    badge: '考纲',
    title: '考情总览与备考攻略',
    file: 'unit/0-exam.html',
    icon: '📋',
    stars: '★★★★★ 必读',
    core: true,
    desc: '100分题型分布、不考章节排除、新旧术语对照表、复习优先级矩阵与论述/案例高分模板。'
  },
  {
    id: 'papers',
    group: '考前总览',
    badge: '打印刷卷',
    title: '模拟卷与打印资料库',
    file: 'unit/papers.html',
    icon: '📄',
    stars: '★★★★★ 14份PDF+ZIP',
    core: true,
    desc: '汇集知识点汇总、章节练习、模拟卷 A–E 及独立评分答案册、考前速查卡、9天复习计划与全套 ZIP 打包下载。'
  },
  {
    id: '1',
    group: '基础与环境分析（第1-3章）',
    badge: '第 1 章',
    title: '第一章 战略管理导论',
    file: 'unit/1.html',
    icon: '01',
    stars: '★★★★ 高频基础',
    core: false,
    desc: '战略本质与5P定义、战略管理三层次、战略管理过程、愿景/使命/目标体系与战略思维。'
  },
  {
    id: '2',
    group: '基础与环境分析（第1-3章）',
    badge: '第 2 章',
    title: '第二章 外部环境分析',
    file: 'unit/2.html',
    icon: '02',
    stars: '★★★★★ 必考工具',
    core: true,
    desc: '宏观PEST分析、产业生命周期、波特五力模型、战略群组与竞争对手分析框架。'
  },
  {
    id: '3',
    group: '基础与环境分析（第1-3章）',
    badge: '第 3 章',
    title: '第三章 内部环境分析',
    file: 'unit/3.html',
    icon: '03',
    stars: '★★★★★ 必考工具',
    core: true,
    desc: '企业资源与能力、核心竞争力与VRIO框架、波特价值链分析、SWOT综合矩阵。'
  },
  {
    id: '5',
    group: '核心重中之重（第5章）',
    badge: '第 5 章 · 核心',
    title: '第五章 业务层战略',
    file: 'unit/5.html',
    icon: '★',
    stars: '★★★★★ 最高重点',
    core: true,
    desc: '低成本定位（成本领先）、差异化战略、聚焦战略（成本/差异化聚焦）、竞争互动与课堂讨论题全解。'
  },
  {
    id: '6',
    group: '公司层战略（第6-8章）',
    badge: '第 6 章',
    title: '第六章 纵向一体化与多元化',
    file: 'unit/6.html',
    icon: '06',
    stars: '★★★★ 靠前重点',
    core: false,
    desc: '前向/后向纵向一体化动因与风险；相关/非相关多元化类型、协同效应、范围经济与BCG组合分析。'
  },
  {
    id: '7',
    group: '公司层战略（第6-8章）',
    badge: '第 7 章',
    title: '第七章 国际化战略',
    file: 'unit/7.html',
    icon: '07',
    stars: '★★★☆ 重点掌握',
    core: false,
    desc: '国际化动因、波特钻石模型、海外进入模式对比、四种国际化战略（国际/多国本土/全球/跨国）。'
  },
  {
    id: '8',
    group: '公司层战略（第6-8章）',
    badge: '第 8 章',
    title: '第八章 战略的推进方式',
    file: 'unit/8.html',
    icon: '08',
    stars: '★★★ 基础核心',
    core: false,
    desc: '内部发展、并购（M&A）动因/类型/整合风险、战略联盟与合作战略基础（已标明教材核心vs拓展）。'
  },
  {
    id: 'cases',
    group: '案例实战（30分题型）',
    badge: '案例专题',
    title: '经典案例库与30分题实战',
    file: 'unit/9-cases.html',
    icon: '💼',
    stars: '★★★★☆ 案例必练',
    core: true,
    desc: '格兰仕、携程、DeepSeek入局空调、乐视、吉利并购沃尔沃五大案例深度拆解与3小问真题模拟。'
  }
];

const STORAGE_KEY = 'strategy_study_reviewed_v1';
const sidebar = document.querySelector('#sidebar');
const nav = document.querySelector('#navList');
const welcome = document.querySelector('#welcome');
const wrap = document.querySelector('#frameWrap');
const frame = document.querySelector('#frame');
const mobile = document.querySelector('#mobileToggle');
const collapse = document.querySelector('#collapse');
const chapterGrid = document.querySelector('#chapterGrid');
const progressText = document.querySelector('#progressText');
const progressFill = document.querySelector('#progressFill');

function getReviewed() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

function setReviewedMap(map) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {}
}

function updateProgressUI() {
  const reviewed = getReviewed();
  const doneCount = units.filter(u => reviewed[u.id]).length;
  if (progressText) progressText.textContent = `${doneCount}/${units.length}`;
  if (progressFill) progressFill.style.width = `${Math.round((doneCount / units.length) * 100)}%`;

  nav.querySelectorAll('[data-id]').forEach(btn => {
    btn.classList.toggle('reviewed', !!reviewed[btn.dataset.id]);
  });
  chapterGrid.querySelectorAll('[data-card-id]').forEach(card => {
    const isDone = !!reviewed[card.dataset.cardId];
    card.classList.toggle('reviewed', isDone);
    const status = card.querySelector('.status-tag');
    if (status) status.textContent = isDone ? '✓ 已复习' : '进入学习 →';
  });
}

function buildNav() {
  nav.innerHTML = '';

  const homeBtn = document.createElement('button');
  homeBtn.type = 'button';
  homeBtn.className = 'nav-item';
  homeBtn.dataset.home = 'true';
  homeBtn.innerHTML = `
    <span class="nav-icon">🏠</span>
    <span class="nav-text-wrap">
      <span class="nav-text">总览主页</span>
    </span>
  `;
  homeBtn.addEventListener('click', () => selectUnit(null, true));
  nav.appendChild(homeBtn);

  units.forEach(u => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'nav-item';
    b.dataset.id = u.id;
    b.title = `${u.title}（${u.stars}）`;
    b.innerHTML = `
      <span class="nav-icon">${u.icon}</span>
      <span class="nav-text-wrap">
        <span class="nav-text">${u.title}</span>
        <span class="nav-stars ${u.core ? 'core' : ''}">${u.stars}</span>
      </span>
      <span class="nav-done-dot" title="已复习">✓</span>
    `;
    b.addEventListener('click', () => selectUnit(u.id, true));
    nav.appendChild(b);
  });
}

function buildWelcomeCards() {
  chapterGrid.innerHTML = '';
  units.forEach(u => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `chapter-card ${u.core ? 'is-core' : ''}`;
    card.dataset.cardId = u.id;
    card.innerHTML = `
      <div class="chapter-card-top">
        <span class="ch-badge">${u.badge}</span>
        <span class="ch-stars ${u.stars.startsWith('★★★★★') ? 'five' : ''}">${u.stars}</span>
      </div>
      <h4>${u.title}</h4>
      <p>${u.desc}</p>
      <div class="chapter-card-foot">
        <span class="status-tag">进入学习 →</span>
      </div>
    `;
    card.addEventListener('click', () => selectUnit(u.id, true));
    chapterGrid.appendChild(card);
  });
}

function selectUnit(id, push = false) {
  const unit = units.find(u => u.id === id);
  welcome.style.display = unit ? 'none' : 'block';
  wrap.classList.toggle('active', !!unit);

  nav.querySelectorAll('.nav-item').forEach(b => {
    if (b.dataset.home) {
      b.classList.toggle('active', !unit);
    } else {
      b.classList.toggle('active', !!unit && b.dataset.id === unit.id);
    }
  });

  if (unit) {
    if (frame.getAttribute('src') !== unit.file) {
      frame.src = unit.file;
    }
    frame.title = unit.title;
  }

  if (push) {
    try {
      const url = new URL(location.href);
      unit ? url.searchParams.set('unit', unit.id) : url.searchParams.delete('unit');
      history.pushState(null, '', url);
    } catch {}
  }

  sidebar.classList.remove('open');
  mobile.setAttribute('aria-expanded', 'false');
}

document.querySelectorAll('[data-jump]').forEach(btn => {
  btn.addEventListener('click', () => selectUnit(btn.dataset.jump, true));
});

mobile.addEventListener('click', () => {
  const open = sidebar.classList.toggle('open');
  mobile.setAttribute('aria-expanded', String(open));
});

collapse.addEventListener('click', () => {
  const closed = sidebar.classList.toggle('collapsed');
  collapse.setAttribute('aria-expanded', String(!closed));
  try {
    localStorage.setItem('strategySidebarCollapsed', String(closed));
  } catch {}
});

try {
  if (localStorage.getItem('strategySidebarCollapsed') === 'true') {
    sidebar.classList.add('collapsed');
  }
} catch {}
collapse.setAttribute('aria-expanded', String(!sidebar.classList.contains('collapsed')));

window.addEventListener('message', e => {
  if (e.data && e.data.type === 'strategy-review-toggle') {
    const map = getReviewed();
    map[e.data.unitId] = !!e.data.reviewed;
    setReviewedMap(map);
    updateProgressUI();
  } else if (e.data && e.data.type === 'strategy-jump') {
    selectUnit(e.data.unitId, true);
  }
});

window.addEventListener('storage', e => {
  if (e.key === STORAGE_KEY) updateProgressUI();
});

window.addEventListener('popstate', () => {
  selectUnit(new URLSearchParams(location.search).get('unit'), false);
});

buildNav();
buildWelcomeCards();
updateProgressUI();
selectUnit(new URLSearchParams(location.search).get('unit'), false);
