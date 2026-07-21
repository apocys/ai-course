(function () {
  var loadedSections = new Set();
  var currentRoute = null;
  var readingProgressBound = false;

  function manifest() { return window.COURSE_MANIFEST || { total: 0, sections: [] }; }
  function sectionMeta(key) { return manifest().sections.find(function (s) { return s.key === key; }); }
  function escapeHTML(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function progressList() {
    if (typeof getProgress === 'function') return getProgress();
    try { return JSON.parse(localStorage.getItem('ai-course-progress') || '[]'); } catch (e) { return []; }
  }
  function completedSet() { return new Set(progressList()); }
  function topicDone(slug) { return typeof isCompleted === 'function' ? isCompleted(slug) : completedSet().has(slug); }
  function sectionPercent(meta) {
    if (!meta || !meta.topics || !meta.topics.length) return 0;
    var done = completedSet();
    var count = meta.topics.filter(function (t) { return done.has(t.slug); }).length;
    return Math.round((count / meta.topics.length) * 100);
  }
  function overallPercent() {
    var topics = manifest().sections.flatMap(function (s) { return s.topics || []; });
    if (!topics.length) return 0;
    var done = completedSet();
    return Math.round((topics.filter(function (t) { return done.has(t.slug); }).length / topics.length) * 100);
  }
  function progressRing(pct, className, label) {
    var radius = 23;
    var circumference = 2 * Math.PI * radius;
    var offset = circumference - (pct / 100) * circumference;
    return '<span class="progress-ring ' + escapeHTML(className || '') + '" aria-label="' + escapeHTML(label || (pct + '% complete')) + '">' +
      '<svg viewBox="0 0 56 56" role="img" aria-hidden="true">' +
      '<circle class="progress-ring-track" cx="28" cy="28" r="23"></circle>' +
      '<circle class="progress-ring-value" cx="28" cy="28" r="23" stroke-dasharray="' + circumference.toFixed(2) + '" stroke-dashoffset="' + offset.toFixed(2) + '"></circle>' +
      '</svg><strong>' + pct + '%</strong></span>';
  }
  function stripHTML(html) {
    var div = document.createElement('div');
    div.innerHTML = String(html || '');
    return div.textContent || div.innerText || '';
  }
  function readingMinutes(topic) {
    var text = stripHTML(topic && topic.content || '');
    var words = (text.trim().match(/\S+/g) || []).length;
    return Math.max(3, Math.ceil(words / 200));
  }
  function truncate(str, len) {
    str = String(str || '').trim();
    return str.length > len ? str.slice(0, len - 1).trim() + '…' : str;
  }
  function chapterUrl(sectionKey, slug) { return '#/section/' + encodeURIComponent(sectionKey) + '/' + encodeURIComponent(slug); }
  function sectionUrl(sectionKey) { return '#/section/' + encodeURIComponent(sectionKey); }

  function parseHash() {
    var hash = (window.location.hash || '#/').replace(/^#/, '') || '/';
    var parts = hash.replace(/^\//, '').split('/').filter(Boolean).map(decodeURIComponent);
    if (!parts.length) return { name: 'landing' };
    if (parts[0] === 'roadmap') return { name: 'roadmap' };
    if (parts[0] === 'section' && parts[1] && parts[2]) return { name: 'chapter', sectionKey: parts[1], slug: parts[2] };
    if (parts[0] === 'section' && parts[1]) return { name: 'section', sectionKey: parts[1] };
    return { name: 'landing' };
  }

  function loadSection(key) {
    return new Promise(function (resolve, reject) {
      window.COURSE_SECTIONS = window.COURSE_SECTIONS || {};
      window.COURSE_DATA = window.COURSE_DATA || {};
      if (window.COURSE_SECTIONS[key] || loadedSections.has(key)) {
        if (window.COURSE_SECTIONS[key]) window.COURSE_DATA[key] = window.COURSE_SECTIONS[key];
        return resolve(window.COURSE_DATA[key]);
      }
      var script = document.createElement('script');
      script.src = 'data/' + encodeURIComponent(key) + '.js';
      script.async = true;
      script.onload = function () {
        loadedSections.add(key);
        if (window.COURSE_SECTIONS[key]) window.COURSE_DATA[key] = window.COURSE_SECTIONS[key];
        document.dispatchEvent(new CustomEvent('course:data-loaded', { detail: { sectionKey: key } }));
        resolve(window.COURSE_DATA[key]);
      };
      script.onerror = function () { reject(new Error('Failed to load section ' + key)); };
      document.head.appendChild(script);
    });
  }

  function loadAllSections() {
    return Promise.all(manifest().sections.map(function (s) { return loadSection(s.key); }));
  }

  function showView(id) {
    document.querySelectorAll('.spa-view').forEach(function (view) {
      var active = view.id === id;
      view.hidden = !active;
      view.classList.toggle('is-active', active);
    });
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }

  function updateNav(route) {
    document.querySelectorAll('[data-nav-route]').forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('href') === window.location.hash);
    });
    var select = document.getElementById('section-select');
    if (select) select.value = route.sectionKey || '';
    if (typeof updateProgressCounter === 'function') updateProgressCounter();
    var counter = document.getElementById('nav-progress');
    if (counter) {
      var pct = overallPercent();
      counter.textContent = pct + '% complete';
      counter.setAttribute('data-progress', pct);
    }
  }

  function renderLandingSections() {
    var grid = document.getElementById('landing-section-grid');
    if (!grid) return;
    grid.innerHTML = manifest().sections.map(function (s) {
      var pct = sectionPercent(s);
      return '<a class="landing-section-card section-card" href="' + sectionUrl(s.key) + '">' +
        '<div class="landing-card-top"><span class="section-icon">' + s.icon + '</span>' + progressRing(pct, 'progress-ring-sm', s.title + ' progress') + '</div>' +
        '<h3>' + escapeHTML(s.title) + '</h3>' +
        '<p>' + escapeHTML(s.description) + '</p>' +
        '<div class="topic-count">' + s.count + ' topics · ' + pct + '% complete</div>' +
      '</a>';
    }).join('');
    grid.dataset.rendered = 'true';
  }

  function updateLandingProgressRings() {
    var grid = document.getElementById('landing-section-grid');
    if (grid) renderLandingSections();
  }

  function systemsCard(sectionKey) {
    var relevance = window.SYSTEMS_RELEVANCE && window.SYSTEMS_RELEVANCE[sectionKey];
    if (!relevance) return '';
    var labels = {
      tokenization: 'Tokenizer',
      'cpu-vs-gpu': 'CPU vs GPU',
      quantization: 'Quantization',
      'kv-cache': 'KV cache'
    };
    var items = Object.keys(labels).map(function (key) {
      var item = relevance[key];
      return '<a class="systems-chip systems-' + escapeHTML(item.status) + '" href="' + escapeHTML(item.href || '/core/en/beginner.html') + '" title="' + escapeHTML(item.reason) + '">' +
        '<span>' + escapeHTML(labels[key]) + '</span><small>' + escapeHTML(item.status) + '</small></a>';
    }).join('');
    return '<section class="systems-card"><div><span class="label">Systems lens</span><h2>How this section affects inference</h2>' +
      '<p>Every category explicitly connects to tokenization, processor choice, quantization, and KV-cache behavior.</p></div>' +
      '<div class="systems-chip-grid">' + items + '</div></section>';
  }

  function renderSection(route) {
    var meta = sectionMeta(route.sectionKey);
    var container = document.getElementById('section-content');
    if (!container) return;
    if (!meta) {
      container.innerHTML = '<div class="empty-state"><h2>Section not found</h2><a class="btn btn-primary" href="#/">Back home</a></div>';
      return;
    }
    var topics = window.COURSE_DATA[route.sectionKey] || [];
    var pct = sectionPercent(meta);
    var firstIncomplete = (meta.topics || []).find(function (t) { return !topicDone(t.slug); }) || (meta.topics || [])[0];
    var outcomes = (meta.topics || []).slice(0, 5).map(function (t) { return '<li>Understand ' + escapeHTML(t.title.replace(/\s*\([^)]*\)/g, '')) + '</li>'; }).join('');
    var doneCount = (meta.topics || []).filter(function (t) { return topicDone(t.slug); }).length;

    container.innerHTML = '<div class="section-overview-layout">' +
      '<section class="section-overview-main">' +
        '<a class="back-link" href="#/">← All sections</a>' +
        '<header class="section-page-header section-hero-card">' +
          '<div class="section-hero-copy"><div class="section-kicker"><span class="section-hero-icon">' + meta.icon + '</span><span class="label">' + escapeHTML(meta.title) + '</span><span class="topic-pill">' + meta.count + ' topics</span></div>' +
          '<h1>' + escapeHTML(meta.title) + '</h1><p>' + escapeHTML(meta.description) + '</p>' +
          (firstIncomplete ? '<a class="btn btn-primary section-start-btn" href="' + chapterUrl(route.sectionKey, firstIncomplete.slug) + '">' + (doneCount ? 'Continue learning' : 'Start section') + ' <span class="btn-arrow">→</span></a>' : '') + '</div>' +
          '<div class="section-progress-card">' + progressRing(pct, 'progress-ring-lg', meta.title + ' progress') + '<span>' + doneCount + '/' + (meta.topics || []).length + ' complete</span></div>' +
        '</header>' +
        '<section class="outcomes-card"><h2>What you’ll learn</h2><ul>' + outcomes + '</ul></section>' +
        systemsCard(route.sectionKey) +
        '<section class="chapter-list"><div class="chapter-list-head"><span class="label">Chapters</span><strong>' + meta.count + ' lessons</strong></div>' +
          topics.map(function (topic, idx) {
            var done = topicDone(topic.slug);
            return '<a class="chapter-row ' + (done ? 'is-completed' : '') + '" href="' + chapterUrl(route.sectionKey, topic.slug) + '">' +
              '<span class="chapter-row-index">' + (done ? '✓' : String(idx + 1).padStart(2, '0')) + '</span>' +
              '<span class="chapter-row-body"><strong>' + escapeHTML(topic.title) + '</strong><small>' + escapeHTML(truncate(topic.description || '', 120)) + '</small></span>' +
              '<span class="chapter-row-meta">' + readingMinutes(topic) + ' min</span>' +
            '</a>';
          }).join('') + '</section>' +
      '</section>' +
    '</div>';
  }

  function neighborChapter(sectionKey, slug, direction) {
    var sections = manifest().sections;
    var sIdx = sections.findIndex(function (s) { return s.key === sectionKey; });
    if (sIdx < 0) return null;
    var topics = sections[sIdx].topics || [];
    var tIdx = topics.findIndex(function (t) { return t.slug === slug; });
    if (tIdx < 0) return null;
    var nextIdx = tIdx + direction;
    if (topics[nextIdx]) return { sectionKey: sectionKey, topic: topics[nextIdx], section: sections[sIdx] };
    var ns = sections[sIdx + direction];
    if (!ns || !ns.topics || !ns.topics.length) return null;
    var nt = direction > 0 ? ns.topics[0] : ns.topics[ns.topics.length - 1];
    return { sectionKey: ns.key, topic: nt, section: ns };
  }

  function renderCourseSidebar(currentSectionKey, currentSlug) {
    return '<button class="sidebar-mobile-toggle" type="button" aria-expanded="false" aria-controls="course-sidebar">☰ Course chapters</button>' +
      '<aside class="course-sidebar" id="course-sidebar" aria-label="Course chapter navigation">' +
      '<div class="sidebar-title">Course content</div>' +
      manifest().sections.map(function (s) {
        var expanded = s.key === currentSectionKey;
        return '<details class="sidebar-section" ' + (expanded ? 'open' : '') + '>' +
          '<summary><span>' + s.icon + ' ' + escapeHTML(s.title) + '</span><em>' + sectionPercent(s) + '%</em></summary>' +
          '<ol>' + (s.topics || []).map(function (t, idx) {
            var done = topicDone(t.slug);
            var active = s.key === currentSectionKey && t.slug === currentSlug;
            return '<li><a class="sidebar-chapter ' + (active ? 'is-active ' : '') + (done ? 'is-completed' : '') + '" href="' + chapterUrl(s.key, t.slug) + '">' +
              '<span class="sidebar-chapter-index">' + (done ? '✓' : idx + 1) + '</span><span>' + escapeHTML(t.title) + '</span></a></li>';
          }).join('') + '</ol>' +
        '</details>';
      }).join('') + '</aside><div class="sidebar-scrim" aria-hidden="true"></div>';
  }

  function bindSidebarToggle(shell) {
    var toggle = shell.querySelector('.sidebar-mobile-toggle');
    var scrim = shell.querySelector('.sidebar-scrim');
    function close() {
      shell.classList.remove('sidebar-open');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    }
    if (toggle) toggle.addEventListener('click', function () {
      var open = shell.classList.toggle('sidebar-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    if (scrim) scrim.addEventListener('click', close);
  }

  function updateChapterReadingProgress() {
    var bar = document.querySelector('.chapter-reading-fill');
    var article = document.getElementById('chapter-article');
    if (!bar || !article) return;
    var rect = article.getBoundingClientRect();
    var total = Math.max(1, article.offsetHeight - window.innerHeight * 0.65);
    var read = Math.min(total, Math.max(0, -rect.top + 110));
    bar.style.width = Math.round((read / total) * 100) + '%';
  }
  function ensureReadingProgressListener() {
    if (readingProgressBound) return;
    readingProgressBound = true;
    window.addEventListener('scroll', updateChapterReadingProgress, { passive: true });
    window.addEventListener('resize', updateChapterReadingProgress);
  }

  function renderChapter(route) {
    var meta = sectionMeta(route.sectionKey);
    var topics = window.COURSE_DATA[route.sectionKey] || [];
    var topic = topics.find(function (t) { return t.slug === route.slug; });
    var shell = document.getElementById('chapter-content');
    if (!shell) return;
    if (!meta || !topic) {
      shell.innerHTML = '<div class="empty-state"><h2>Chapter not found</h2><a class="btn btn-primary" href="' + sectionUrl(route.sectionKey || '') + '">Back to section</a></div>';
      return;
    }
    var tag = (topic.tags && topic.tags[0]) || meta.title;
    var completed = topicDone(topic.slug);
    var body = topic.content || '';
    var contentHTML = body.trim().startsWith('<') ? body : (typeof markdownToHTML === 'function' ? markdownToHTML(body) : '<p>' + escapeHTML(body) + '</p>');
    var prev = neighborChapter(route.sectionKey, route.slug, -1);
    var next = neighborChapter(route.sectionKey, route.slug, 1);

    shell.innerHTML = '<div class="chapter-shell">' + renderCourseSidebar(route.sectionKey, route.slug) +
      '<main class="chapter-main">' +
        '<div class="chapter-reading-bar" aria-hidden="true"><span class="chapter-reading-fill"></span></div>' +
        '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="#/">Home</a><span>›</span><a href="' + sectionUrl(route.sectionKey) + '">' + escapeHTML(meta.title) + '</a><span>›</span><strong>' + escapeHTML(topic.title) + '</strong></nav>' +
        '<article class="chapter-article" id="chapter-article">' +
          '<div class="detail-tag">' + escapeHTML(tag) + '</div>' +
          '<h1 class="detail-title">' + escapeHTML(topic.title) + '</h1>' +
          '<p class="chapter-description">' + escapeHTML(topic.description || '') + '</p>' +
          '<div class="detail-body">' + contentHTML + '</div>' +
          '<button class="detail-done-btn' + (completed ? ' is-done' : '') + '" data-slug="' + escapeHTML(topic.slug) + '">' + (completed ? '✓ Completed' : 'Mark as done') + '</button>' +
        '</article>' +
        '<nav class="chapter-prev-next" aria-label="Previous and next chapters">' +
          (prev ? '<a class="chapter-nav-card prev" href="' + chapterUrl(prev.sectionKey, prev.topic.slug) + '"><span>← Previous</span><strong>' + escapeHTML(prev.topic.title) + '</strong><small>' + escapeHTML(prev.section.title) + '</small></a>' : '<span></span>') +
          (next ? '<a class="chapter-nav-card next" href="' + chapterUrl(next.sectionKey, next.topic.slug) + '"><span>Next →</span><strong>' + escapeHTML(next.topic.title) + '</strong><small>' + escapeHTML(next.section.title) + '</small></a>' : '<a class="chapter-nav-card next" href="#/"><span>Complete</span><strong>Back to course home</strong></a>') +
        '</nav>' +
      '</main></div>';

    bindSidebarToggle(shell);
    ensureReadingProgressListener();
    requestAnimationFrame(updateChapterReadingProgress);

    var button = shell.querySelector('.detail-done-btn');
    if (button && typeof toggleCompletion === 'function') {
      button.addEventListener('click', function () {
        var nowDone = toggleCompletion(topic.slug);
        button.textContent = nowDone ? '✓ Completed' : 'Mark as done';
        button.classList.toggle('is-done', nowDone);
        shell.querySelectorAll('a[href="' + chapterUrl(route.sectionKey, topic.slug) + '"]').forEach(function (link) {
          link.classList.toggle('is-completed', nowDone);
          var idx = link.querySelector('.sidebar-chapter-index');
          if (idx) idx.textContent = nowDone ? '✓' : (topics.findIndex(function (t) { return t.slug === topic.slug; }) + 1);
        });
        updateNav(route);
        updateLandingProgressRings();
      });
    }
  }

  function renderRoadmap() {
    var placeholder = document.getElementById('roadmap-placeholder');
    if (placeholder && (!window.FLOW_DATA || !Array.isArray(window.FLOW_DATA.nodes) || !window.FLOW_DATA.nodes.length)) {
      placeholder.hidden = false;
    }
    return loadAllSections().then(function () {
      updateNav(currentRoute || parseHash());
    });
  }

  function route() {
    currentRoute = parseHash();
    updateNav(currentRoute);
    renderLandingSections();
    var p = Promise.resolve();
    if (currentRoute.name === 'landing') { showView('view-landing'); }
    else if (currentRoute.name === 'roadmap') { showView('view-roadmap'); p = renderRoadmap(); }
    else if (currentRoute.name === 'section') { showView('view-section'); p = loadSection(currentRoute.sectionKey).then(function () { renderSection(currentRoute); }); }
    else if (currentRoute.name === 'chapter') { showView('view-chapter'); p = loadSection(currentRoute.sectionKey).then(function () { renderChapter(currentRoute); }); }
    p.catch(function (err) { console.error(err); });
  }

  window.CourseRouter = { route: route, parseHash: parseHash, loadSection: loadSection, loadAllSections: loadAllSections };

  document.addEventListener('DOMContentLoaded', function () {
    var select = document.getElementById('section-select');
    if (select) {
      select.innerHTML = '<option value="">Sections</option>' + manifest().sections.map(function (s) { return '<option value="' + escapeHTML(s.key) + '">' + s.icon + ' ' + escapeHTML(s.title) + '</option>'; }).join('');
      select.addEventListener('change', function () { if (select.value) window.location.hash = '#/section/' + select.value; });
    }
    window.addEventListener('hashchange', route);
    window.addEventListener('storage', function (event) { if (event.key === 'ai-course-progress') { updateNav(parseHash()); renderLandingSections(); } });
    route();
  });
})();
