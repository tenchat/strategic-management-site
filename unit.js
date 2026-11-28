const STORAGE_KEY = 'strategy_study_reviewed_v1';

// Tab Switching
const tabs = document.querySelectorAll('.nav-tab');
const sections = document.querySelectorAll('.section');

function switchTab(targetId) {
  tabs.forEach(b => {
    const active = b.dataset.target === targetId;
    b.classList.toggle('active', active);
    b.setAttribute('aria-pressed', String(active));
  });
  sections.forEach(s => {
    s.classList.toggle('active', s.id === 'section-' + targetId);
  });
  renderVisibleMermaid();
  loadVisiblePdfs();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function loadVisiblePdfs() {
  document.querySelectorAll('.section.active iframe.pdf-viewer[data-src]').forEach(el => {
    if (!el.getAttribute('src')) {
      el.setAttribute('src', el.dataset.src);
    }
  });
}

// Offline Mermaid Rendering (renders visible sections cleanly)
if (window.mermaid) {
  window.mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'loose',
    theme: 'base',
    flowchart: {
      curve: 'basis',
      nodeSpacing: 26,
      rankSpacing: 46,
      padding: 12,
      useMaxWidth: true
    },
    themeVariables: {
      fontFamily: '-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif',
      fontSize: '13px',
      primaryColor: '#e6f0ef',
      primaryTextColor: '#092627',
      primaryBorderColor: '#0f3d3e',
      lineColor: '#526063',
      secondaryColor: '#fef3c7',
      tertiaryColor: '#fef2f2'
    }
  });
}

function renderVisibleMermaid() {
  if (!window.mermaid) return;
  const nodes = Array.from(document.querySelectorAll('.section.active .mermaid:not([data-processed="true"])'));
  if (!nodes.length) return;
  window.mermaid.run({ nodes }).catch(() => {});
}

document.addEventListener('DOMContentLoaded', renderVisibleMermaid);
if (document.readyState !== 'loading') {
  renderVisibleMermaid();
}

tabs.forEach(button => {
  button.addEventListener('click', () => switchTab(button.dataset.target));
});

document.querySelectorAll('[data-switch-tab]').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.switchTab));
});

tabs.forEach(b => b.setAttribute('aria-pressed', String(b.classList.contains('active'))));

// Star Importance Filtering
const filterBtns = document.querySelectorAll('.filter-btn');
const kpCards = document.querySelectorAll('.kp-card[data-stars]');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const minStars = Number(btn.dataset.min || 0);
    filterBtns.forEach(b => b.classList.toggle('active', b === btn));

    kpCards.forEach(card => {
      const stars = Number(card.dataset.stars || 0);
      card.classList.toggle('card-hidden', stars < minStars);
    });

    // Update empty messages per section
    sections.forEach(sec => {
      const msg = sec.querySelector('.empty-filter-msg');
      if (!msg) return;
      const secCards = sec.querySelectorAll('.kp-card[data-stars]');
      if (!secCards.length) return;
      const visibleCount = Array.from(secCards).filter(c => !c.classList.contains('card-hidden')).length;
      msg.style.display = visibleCount === 0 ? 'block' : 'none';
    });
  });
});

// Interactive Q&A Toggles
document.querySelectorAll('.qa-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const ans = btn.nextElementSibling;
    if (!ans) return;
    const open = ans.classList.toggle('open');
    btn.textContent = open ? '收起解析 ▲' : '查看参考答案与采分点 ▼';
  });
});

const toggleAllBtn = document.querySelector('#toggleAllAnswers');
if (toggleAllBtn) {
  let allOpen = false;
  toggleAllBtn.addEventListener('click', () => {
    allOpen = !allOpen;
    document.querySelectorAll('.qa-answer').forEach(ans => ans.classList.toggle('open', allOpen));
    document.querySelectorAll('.qa-toggle').forEach(btn => {
      btn.textContent = allOpen ? '收起解析 ▲' : '查看参考答案与采分点 ▼';
    });
    toggleAllBtn.textContent = allOpen ? '全部收起答案' : '全部展开答案';
  });
}

// Chapter Review Completion Sync
const reviewBtn = document.querySelector('#markReviewedBtn');
if (reviewBtn) {
  const unitId = document.body.dataset.unitId;
  const loadState = () => {
    try {
      const map = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return !!map[unitId];
    } catch {
      return false;
    }
  };

  const renderBtn = done => {
    reviewBtn.classList.toggle('done', done);
    reviewBtn.textContent = done ? '✓ 本章已标记为复习完成（点击取消）' : '☐ 标记本章已复习完成';
  };

  let isDone = loadState();
  renderBtn(isDone);

  reviewBtn.addEventListener('click', () => {
    isDone = !isDone;
    try {
      const map = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      map[unitId] = isDone;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    } catch {}
    renderBtn(isDone);
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'strategy-review-toggle', unitId, reviewed: isDone }, '*');
      }
    } catch {}
  });
}

// Cross-unit jump buttons inside iframe
document.querySelectorAll('[data-jump-unit]').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.jumpUnit;
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: 'strategy-jump', unitId: targetId }, '*');
    }
  });
});

// 默写模式 (Semantic Cloze Mode: 仅隐藏人工精准标注的 .cloze 重点，不盲目隐藏所有加粗)
(function initReciteMode() {
  const navInner = document.querySelector('.nav-bar-inner');
  if (!navInner) return;

  const clozeEls = document.querySelectorAll('.page-wrap .cloze');
  if (!clozeEls.length) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'recite-btn';
  btn.id = 'reciteModeBtn';
  btn.setAttribute('aria-pressed', 'false');
  btn.textContent = '🧠 默写模式';
  btn.title = '仅隐藏标注的核心考点，点击单处可独立显示/遮盖';

  const starFilter = navInner.querySelector('.star-filter');
  if (starFilter) {
    starFilter.appendChild(btn);
  } else {
    navInner.appendChild(btn);
  }

  let active = false;
  btn.addEventListener('click', () => {
    active = !active;
    document.body.classList.toggle('recite-mode', active);
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
    btn.textContent = active ? `👁️ 显示全部 (${clozeEls.length})` : '🧠 默写模式';
    if (!active) {
      document.querySelectorAll('.page-wrap .cloze.revealed').forEach(el => el.classList.remove('revealed'));
    }
  });

  // 点击单个隐藏重点可独立展开/收起
  const pageWrap = document.querySelector('.page-wrap');
  if (pageWrap) {
    pageWrap.addEventListener('click', e => {
      if (!document.body.classList.contains('recite-mode')) return;
      const target = e.target.closest('.cloze');
      if (!target) return;
      target.classList.toggle('revealed');
    });
  }
})();

// 卡片知识点掌握标记 (Per-Card Mastery Checkbox + localStorage)
(function initCardMastery() {
  const MASTERY_KEY = 'strategy_card_mastery_v1';
  const unitId = document.body.dataset.unitId || location.pathname;
  const cards = Array.from(document.querySelectorAll('.page-wrap .card'));
  if (!cards.length) return;

  const loadAll = () => {
    try {
      return JSON.parse(localStorage.getItem(MASTERY_KEY) || '{}');
    } catch {
      return {};
    }
  };

  const saveAll = data => {
    try {
      localStorage.setItem(MASTERY_KEY, JSON.stringify(data));
    } catch {}
  };

  const stateMap = loadAll();

  // 顶部导航栏增加本页掌握进度统计
  const navInner = document.querySelector('.nav-bar-inner');
  let summaryPill = null;
  if (navInner) {
    summaryPill = document.createElement('span');
    summaryPill.className = 'mastery-summary-pill';
    summaryPill.id = 'masterySummaryPill';
    const starFilter = navInner.querySelector('.star-filter');
    if (starFilter) {
      starFilter.appendChild(summaryPill);
    } else {
      navInner.appendChild(summaryPill);
    }
  }

  const cardKeys = [];

  function updateSummary() {
    if (!summaryPill) return;
    const masteredCount = cardKeys.filter(k => !!stateMap[k]).length;
    summaryPill.textContent = `✓ 已掌握 ${masteredCount}/${cardKeys.length}`;
  }

  cards.forEach((card, idx) => {
    const heading = card.querySelector('.card-header h2, .card-header h3, h2, h3');
    const titleSnippet = heading ? heading.textContent.trim().slice(0, 28) : `card-${idx}`;
    const cardKey = `${unitId}::${idx}::${titleSnippet}`;
    cardKeys.push(cardKey);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'card-mastery-btn';
    btn.innerHTML = '<span class="mastery-box" aria-hidden="true">✓</span><span class="mastery-label">未掌握</span>';

    const applyState = mastered => {
      card.classList.toggle('card-mastered', mastered);
      btn.classList.toggle('mastered', mastered);
      btn.setAttribute('aria-pressed', String(mastered));
      const label = btn.querySelector('.mastery-label');
      if (label) label.textContent = mastered ? '已掌握' : '未掌握';
    };

    applyState(!!stateMap[cardKey]);

    btn.addEventListener('click', e => {
      e.stopPropagation();
      const next = !stateMap[cardKey];
      if (next) {
        stateMap[cardKey] = true;
      } else {
        delete stateMap[cardKey];
      }
      saveAll(stateMap);
      applyState(next);
      updateSummary();
    });

    const header = card.querySelector('.card-header');
    if (header) {
      let rightWrap = header.querySelector('.card-header-right');
      if (!rightWrap) {
        rightWrap = document.createElement('div');
        rightWrap.className = 'card-header-right';
        // 将原有星级徽章等右侧元素收拢到一起，确保掌握框稳居最右上角
        Array.from(header.children).forEach(child => {
          if (!/^H[1-6]$/.test(child.tagName)) {
            rightWrap.appendChild(child);
          }
        });
        header.appendChild(rightWrap);
      }
      rightWrap.appendChild(btn);
    } else {
      btn.classList.add('floating-mastery');
      card.appendChild(btn);
    }
  });

  updateSummary();
})();
