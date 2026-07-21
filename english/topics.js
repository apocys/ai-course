/**
 * topics.js — Topic rendering, detail panel, search, and completion tracking
 * AI Engineer Course Website
 *
 * Dependencies:
 *   window.COURSE_DATA  — { [sectionKey]: Topic[] }
 *   window.openTopic(slug)  — slides in the detail panel (app.js)
 *   window.closeTopic()     — closes the detail panel (app.js)
 */

/* ─── Completion Tracking Helpers ─────────────────────────────────────────── */

const PROGRESS_KEY = 'ai-course-progress';

function getProgress() {
  try {
    return JSON.parse(localStorage.getItem(PROGRESS_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveProgress(slugs) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(slugs));
}

function isCompleted(slug) {
  return getProgress().includes(slug);
}

function toggleCompletion(slug) {
  const progress = getProgress();
  const idx = progress.indexOf(slug);
  if (idx === -1) {
    progress.push(slug);
  } else {
    progress.splice(idx, 1);
  }
  saveProgress(progress);
  return progress.includes(slug);
}

/* ─── Progress Counter ─────────────────────────────────────────────────────── */

function updateProgressCounter() {
  const counter = document.querySelector('#nav-progress, .nav-progress, [data-progress]');
  if (!counter || !window.COURSE_DATA) return;

  const allTopics = Object.values(window.COURSE_DATA).flat();
  const total = allTopics.length;
  if (total === 0) return;

  const done = getProgress().filter(slug =>
    allTopics.some(t => t.slug === slug)
  ).length;

  const pct = Math.round((done / total) * 100);
  counter.textContent = `${pct}% complete`;
  counter.setAttribute('data-progress', pct);
}

/* ─── Markdown → HTML Converter ────────────────────────────────────────────── */

function markdownToHTML(md) {
  if (!md) return '';

  const lines = md.split('\n');
  const output = [];
  let inCodeBlock = false;
  let codeBuffer = [];
  let inList = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Fenced code blocks (```)
    if (line.trim().startsWith('```')) {
      if (inCodeBlock) {
        // Close code block
        output.push('<pre><code>' + escapeHTML(codeBuffer.join('\n')) + '</code></pre>');
        codeBuffer = [];
        inCodeBlock = false;
      } else {
        if (inList) { output.push('</ul>'); inList = false; }
        inCodeBlock = true;
      }
      continue;
    }

    if (inCodeBlock) {
      codeBuffer.push(line);
      continue;
    }

    // Close list before non-list content
    const isBullet = /^\s*[-*]\s+/.test(line);
    if (inList && !isBullet) {
      output.push('</ul>');
      inList = false;
    }

    // ## Headings → <h3>
    if (/^##\s+/.test(line)) {
      const text = inlineMarkdown(line.replace(/^##\s+/, ''));
      output.push(`<h3>${text}</h3>`);
      continue;
    }

    // # Headings → <h4> (single #, lower priority)
    if (/^#\s+/.test(line)) {
      const text = inlineMarkdown(line.replace(/^#\s+/, ''));
      output.push(`<h4>${text}</h4>`);
      continue;
    }

    // Bullet list items
    if (isBullet) {
      if (!inList) { output.push('<ul>'); inList = true; }
      const text = inlineMarkdown(line.replace(/^\s*[-*]\s+/, ''));
      output.push(`<li>${text}</li>`);
      continue;
    }

    // Empty line → paragraph break (skip)
    if (line.trim() === '') {
      output.push('');
      continue;
    }

    // Regular paragraph line
    output.push(`<p>${inlineMarkdown(line)}</p>`);
  }

  // Close any open structures
  if (inCodeBlock && codeBuffer.length) {
    output.push('<pre><code>' + escapeHTML(codeBuffer.join('\n')) + '</code></pre>');
  }
  if (inList) output.push('</ul>');

  return output.join('\n');
}

function inlineMarkdown(text) {
  // **bold**
  text = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  // `code`
  text = text.replace(/`([^`]+)`/g, '<code>$1</code>');
  // _italic_
  text = text.replace(/\_(.+?)\_/g, '<em>$1</em>');
  return text;
}

function escapeHTML(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ─── Find Topic Across All Sections ───────────────────────────────────────── */

function findTopic(slug) {
  if (!window.COURSE_DATA) return null;
  for (const [sectionKey, topics] of Object.entries(window.COURSE_DATA)) {
    const topic = topics.find(t => t.slug === slug);
    if (topic) return { topic, sectionKey };
  }
  return null;
}

/* ─── Create Topic Card ─────────────────────────────────────────────────────── */

function createTopicCard(topic, sectionKey) {
  const card = document.createElement('div');
  card.className = 'topic-card';
  card.dataset.topic = topic.slug;
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', topic.title);

  const tag = (topic.tags && topic.tags[0]) || sectionKey;
  const desc = topic.description
    ? topic.description.length > 120
      ? topic.description.slice(0, 120) + '…'
      : topic.description
    : '';

  card.innerHTML = `
    <div class="topic-card-tag">${escapeHTML(tag)}</div>
    <div class="topic-card-title">${escapeHTML(topic.title)}</div>
    <div class="topic-card-desc">${escapeHTML(desc)}</div>
  `;

  // Completion checkmark
  if (isCompleted(topic.slug)) {
    card.classList.add('is-completed');
    const check = document.createElement('div');
    check.className = 'topic-card-check';
    check.setAttribute('aria-label', 'Completed');
    check.textContent = '✓';
    card.appendChild(check);
  }

  // Click handler
  card.addEventListener('click', () => window.openTopic(topic.slug));

  // Keyboard handler (Enter key)
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      window.openTopic(topic.slug);
    }
  });

  return card;
}

/* ─── Render All Topics ─────────────────────────────────────────────────────── */

function renderTopics() {
  if (!window.COURSE_DATA) {
    console.warn('topics.js: window.COURSE_DATA is not defined.');
    return;
  }

  for (const [sectionKey, topics] of Object.entries(window.COURSE_DATA)) {
    const section = document.getElementById(`section-${sectionKey}`);
    if (!section) continue;

    const grid = section.querySelector('.topics-grid');
    if (!grid) continue;

    grid.innerHTML = '';

    for (const topic of topics) {
      const card = createTopicCard(topic, sectionKey);
      grid.appendChild(card);
    }
  }

  updateProgressCounter();
}

/* ─── Show Topic Detail ─────────────────────────────────────────────────────── */

function showTopicDetail(slug) {
  const result = findTopic(slug);
  if (!result) {
    console.warn(`topics.js: topic "${slug}" not found in COURSE_DATA`);
    return;
  }

  const { topic, sectionKey } = result;
  const tag = (topic.tags && topic.tags[0]) || sectionKey;
  const completed = isCompleted(slug);
  // Content may be pre-rendered HTML or markdown — detect and handle
  const rawContent = topic.content || '';
  const contentHTML = rawContent.startsWith('<') ? rawContent : markdownToHTML(rawContent);

  const panel = document.getElementById('detail-panel');
  const panelContent = document.getElementById('panel-content') || panel;
  if (!panel) return;

  panelContent.innerHTML = `
    <div class="detail-tag">${escapeHTML(tag)}</div>
    <h2 class="detail-title">${escapeHTML(topic.title)}</h2>
    <div class="detail-body">${contentHTML}</div>
    <button class="detail-done-btn${completed ? ' is-done' : ''}" data-slug="${escapeHTML(slug)}">
      ${completed ? '✓ Completed' : 'Mark as done'}
    </button>
  `;

  // Mark as done button handler
  const doneBtn = panel.querySelector('.detail-done-btn');
  doneBtn.addEventListener('click', () => {
    const nowDone = toggleCompletion(slug);
    doneBtn.textContent = nowDone ? '✓ Completed' : 'Mark as done';
    doneBtn.classList.toggle('is-done', nowDone);

    // Update card in the grid
    const card = document.querySelector(`.topic-card[data-topic="${slug}"]`);
    if (card) {
      card.classList.toggle('is-completed', nowDone);
      let check = card.querySelector('.topic-card-check');
      if (nowDone && !check) {
        check = document.createElement('div');
        check.className = 'topic-card-check';
        check.setAttribute('aria-label', 'Completed');
        check.textContent = '✓';
        card.appendChild(check);
      } else if (!nowDone && check) {
        check.remove();
      }
    }

    updateProgressCounter();
  });
}

/* ─── Search / Filter ───────────────────────────────────────────────────────── */

function initSearch() {
  const searchInput = document.getElementById('search-input');
  if (!searchInput) return;

  searchInput.addEventListener('keyup', () => {
    const query = searchInput.value.trim().toLowerCase();
    const cards = document.querySelectorAll('.topic-card');

    cards.forEach(card => {
      const slug = card.dataset.topic;
      const result = findTopic(slug);
      if (!result) { card.style.display = ''; return; }

      const { topic } = result;
      const haystack = `${topic.title} ${topic.description || ''}`.toLowerCase();
      card.style.display = (!query || haystack.includes(query)) ? '' : 'none';
    });
  });
}

/* ─── Hook into openTopic ───────────────────────────────────────────────────── */

(function hookOpenTopic() {
  // Strategy 1: listen for a custom 'topicOpen' event dispatched by app.js
  window.addEventListener('topicOpen', (e) => {
    if (e.detail && e.detail.slug) showTopicDetail(e.detail.slug);
  });

  // Strategy 2: wrap window.openTopic once it's available
  // Use a setter trap so we wrap even if app.js loads after us
  let _openTopic = window.openTopic;

  function wrapOpenTopic(fn) {
    return function openTopicWrapped(slug) {
      showTopicDetail(slug);
      return fn(slug);
    };
  }

  if (typeof _openTopic === 'function') {
    window.openTopic = wrapOpenTopic(_openTopic);
  } else {
    Object.defineProperty(window, 'openTopic', {
      configurable: true,
      get() { return _openTopic; },
      set(fn) {
        _openTopic = typeof fn === 'function' ? wrapOpenTopic(fn) : fn;
      }
    });
  }
})();

/* ─── Init ──────────────────────────────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  renderTopics();
  initSearch();
});
