/**
 * app.js — AI Engineer Course Flowchart
 * Visual roadmap layout (roadmap.sh style)
 * Dependencies: gsap, ScrollTrigger, window.FLOW_DATA, window.COURSE_DATA
 */

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────

function slugify(text) {
  return text.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function getNodeById(id) {
  return (window.FLOW_DATA && window.FLOW_DATA.nodes || []).find(n => n.id === id);
}

function nodeCenter(node) {
  return {
    x: node.x + (node.w || 160) / 2,
    y: node.y + (node.h || 48) / 2,
  };
}

// ─────────────────────────────────────────────
// Responsive scaling
// ─────────────────────────────────────────────

function applyResponsiveScale() {
  const w = window.innerWidth;
  let scale;
  if (w < 768) {
    scale = 0.5;
  } else if (w < 1200) {
    scale = 0.7;
  } else {
    scale = 1;
  }
  document.documentElement.style.setProperty('--flow-scale', scale);
  const container = document.getElementById('flow-container');
  if (container) {
    container.style.transform = `scale(${scale})`;
    container.style.transformOrigin = 'top center';
  }
}

// ─────────────────────────────────────────────
// Progress Bar
// ─────────────────────────────────────────────

function initProgressBar() {
  // Use static bar from HTML, or create one if missing
  let bar = document.getElementById('scroll-progress-bar') || document.getElementById('progress-bar');
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'scroll-progress-bar';
    document.body.prepend(bar);
  }

  function updateBar() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
    bar.style.width = pct + '%';
  }

  window.addEventListener('scroll', updateBar, { passive: true });
  updateBar();
}

// ─────────────────────────────────────────────
// Detail Panel
// ─────────────────────────────────────────────

window.openTopic = function openTopic(slug) {
  const panel = document.getElementById('detail-panel');
  const backdrop = document.getElementById('panel-backdrop');
  if (!panel) return;

  panel.classList.add('open');
  panel.removeAttribute('aria-hidden');
  if (backdrop) backdrop.classList.add('active');

  // Dispatch event for topics.js
  document.dispatchEvent(new CustomEvent('topicOpen', { detail: { slug } }));
};

window.closeTopic = function closeTopic() {
  const panel = document.getElementById('detail-panel');
  const backdrop = document.getElementById('panel-backdrop');
  if (panel) {
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
  }
  if (backdrop) backdrop.classList.remove('active');
};

function initDetailPanel() {
  // Escape key closes
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') window.closeTopic();
  });

  // Static close button
  const closeBtn = document.getElementById('panel-close-btn');
  if (closeBtn) closeBtn.addEventListener('click', window.closeTopic);

  // Backdrop click closes
  const backdrop = document.getElementById('panel-backdrop');
  if (backdrop) backdrop.addEventListener('click', window.closeTopic);

  // Dynamic close buttons injected by topics.js (detail-close class)
  document.addEventListener('click', function (e) {
    if (e.target.closest('.detail-close')) window.closeTopic();
  });
}

// ─────────────────────────────────────────────
// Hover effects
// ─────────────────────────────────────────────

function addHoverEffect(el) {
  // CSS transitions handle hover; no GSAP needed here.
  // (GSAP hover effects removed for dependency-free operation)
}

// ─────────────────────────────────────────────
// Render Nodes
// ─────────────────────────────────────────────

function renderNodes(container, nodes) {
  const els = [];

  nodes.forEach(function (node) {
    const el = document.createElement('div');
    el.classList.add('flow-node');
    el.dataset.type = node.type;
    el.dataset.nodeId = node.id;

    // Inline position/size
    el.style.cssText = [
      'position: absolute',
      'left: ' + node.x + 'px',
      'top: ' + node.y + 'px',
      'width: ' + (node.w || 160) + 'px',
      'min-height: ' + (node.h || 48) + 'px',
      'box-sizing: border-box',
    ].join('; ');

    // Apply custom bg/border — skip white/light colors (use dark theme defaults)
    // Only apply if it's a non-trivial, non-white color
    const skipBg = !node.bg || node.bg === '' || /^#fff/i.test(node.bg) || /^white$/i.test(node.bg) || node.bg === 'transparent';
    const skipBorder = !node.border || node.border === '' || /^#000/i.test(node.border) || node.border === 'transparent';
    if (!skipBg) el.style.background = node.bg;
    if (!skipBorder) el.style.borderColor = node.border;
    // Mark paragraph nodes that had an explicit bg (for slightly different styling)
    if (node.type === 'paragraph' && !skipBg) el.classList.add('node-has-bg');

    // Inner HTML by type
    switch (node.type) {
      case 'topic':
      case 'subtopic':
      case 'button':
        el.innerHTML = '<span class="node-label">' + escapeHtml(node.label) + '</span>';
        break;
      case 'label':
        el.innerHTML = '<span class="node-label-text">' + escapeHtml(node.label) + '</span>';
        break;
      case 'section':
        el.innerHTML = '';
        break;
      case 'paragraph':
        el.innerHTML = '<span class="node-paragraph">' + escapeHtml(node.label) + '</span>';
        break;
      case 'title':
        el.innerHTML = '<h1 class="node-title">' + escapeHtml(node.label) + '</h1>';
        break;
      default:
        el.innerHTML = '<span class="node-label">' + escapeHtml(node.label) + '</span>';
    }

    // Clickable for topic/subtopic
    if (node.type === 'topic' || node.type === 'subtopic') {
      el.style.cursor = 'pointer';
      el.addEventListener('click', function () {
        window.openTopic(slugify(node.label));
      });
      addHoverEffect(el);
    }

    // Start invisible for animation
    el.style.opacity = '0';

    container.appendChild(el);
    els.push({ el, node });
  });

  return els;
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ─────────────────────────────────────────────
// Render Edges (SVG)
// ─────────────────────────────────────────────

function renderEdges(svgEl, edges, nodeMap) {
  const lines = [];

  edges.forEach(function (edge) {
    const src = nodeMap[edge.source];
    const tgt = nodeMap[edge.target];
    if (!src || !tgt) return;

    const sc = nodeCenter(src);
    const tc = nodeCenter(tgt);

    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', sc.x);
    line.setAttribute('y1', sc.y);
    line.setAttribute('x2', tc.x);
    line.setAttribute('y2', tc.y);
    line.setAttribute('stroke', 'hsl(220, 15%, 25%)');
    line.setAttribute('stroke-width', '2');
    line.style.opacity = (window.gsap && window.ScrollTrigger) ? '0' : '0.5';

    // Dashed if style contains "8"
    if (edge.style && edge.style.includes('8')) {
      line.setAttribute('stroke-dasharray', '6 4');
    }

    // Store midpoint y for scroll reveal ordering
    line._midY = (sc.y + tc.y) / 2;

    svgEl.appendChild(line);
    lines.push(line);
  });

  return lines;
}

// ─────────────────────────────────────────────
// GSAP Animations
// ─────────────────────────────────────────────

function initNodeAnimations(nodeEls) {
  if (!window.gsap || !window.ScrollTrigger) return;

  // Sort by y position so higher nodes animate first
  const sorted = [...nodeEls].sort((a, b) => a.node.y - b.node.y);

  sorted.forEach(function ({ el, node }) {
    gsap.fromTo(el,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      }
    );
  });
}

function initEdgeAnimations(lines) {
  if (!window.gsap || !window.ScrollTrigger) return;

  // Sort by midpoint Y
  var sorted = lines.slice().sort(function(a, b) { return a._midY - b._midY; });
  var container = document.getElementById('flow-container');

  sorted.forEach(function (line, i) {
    gsap.fromTo(line,
      { opacity: 0 },
      {
        opacity: 0.6,
        duration: 0.4,
        delay: i * 0.01,
        scrollTrigger: {
          trigger: container,
          start: function() { return (line._midY - 200) + 'px top'; },
          once: true,
        },
      }
    );
  });
}

// ─────────────────────────────────────────────
// Main init
// ─────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', function () {

  // ── Native smooth scroll ──
  document.documentElement.style.scrollBehavior = 'smooth';

  // ── Register GSAP plugin ──
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  // ── Progress bar ──
  initProgressBar();

  // ── Detail panel ──
  initDetailPanel();

  // ── Responsive scale ──
  applyResponsiveScale();
  window.addEventListener('resize', applyResponsiveScale, { passive: true });

  // ── Flow data check ──
  if (!window.FLOW_DATA || !Array.isArray(window.FLOW_DATA.nodes) || window.FLOW_DATA.nodes.length === 0) {
    console.warn('[app.js] window.FLOW_DATA not available or has no nodes.');
    var placeholder = document.getElementById('roadmap-placeholder');
    if (placeholder) placeholder.hidden = false;
    initViewToggle();
    return;
  }

  const nodes = window.FLOW_DATA.nodes;
  const edges = window.FLOW_DATA.edges || [];

  // ── Get containers ──
  const flowContainer = document.getElementById('flow-container');
  const flowNodesEl = document.getElementById('flow-nodes');
  const flowEdgesSvg = document.getElementById('flow-edges');

  if (!flowContainer || !flowNodesEl || !flowEdgesSvg) {
    console.warn('[app.js] Missing #flow-container, #flow-nodes, or #flow-edges elements.');
    return;
  }

  // ── Calculate bounds ──
  const PADDING = 100;
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;

  nodes.forEach(function (n) {
    minX = Math.min(minX, n.x);
    minY = Math.min(minY, n.y);
    maxX = Math.max(maxX, n.x + (n.w || 160));
    maxY = Math.max(maxY, n.y + (n.h || 48));
  });

  const totalW = (maxX - minX) + PADDING * 2;
  const totalH = (maxY - minY) + PADDING * 2;

  // Offset: if nodes don't start at 0, shift them
  const offsetX = PADDING - minX;
  const offsetY = PADDING - minY;

  // Apply offset to all nodes (mutate for rendering; doesn't affect source data)
  const shiftedNodes = nodes.map(function (n) {
    return Object.assign({}, n, {
      x: n.x + offsetX,
      y: n.y + offsetY,
    });
  });

  // ── Size the container ──
  flowContainer.style.width = totalW + 'px';
  flowContainer.style.height = totalH + 'px';
  flowContainer.style.position = 'relative';

  // ── Size the SVG ──
  flowEdgesSvg.setAttribute('width', totalW);
  flowEdgesSvg.setAttribute('height', totalH);
  flowEdgesSvg.style.position = 'absolute';
  flowEdgesSvg.style.top = '0';
  flowEdgesSvg.style.left = '0';
  flowEdgesSvg.style.pointerEvents = 'none';
  flowEdgesSvg.style.zIndex = '0';

  // ── Position the nodes container ──
  flowNodesEl.style.position = 'absolute';
  flowNodesEl.style.top = '0';
  flowNodesEl.style.left = '0';
  flowNodesEl.style.width = '100%';
  flowNodesEl.style.height = '100%';
  flowNodesEl.style.zIndex = '1';

  // ── Build node map (shifted) ──
  const nodeMap = {};
  shiftedNodes.forEach(function (n) { nodeMap[n.id] = n; });

  // ── Render nodes ──
  const renderedNodeEls = renderNodes(flowNodesEl, shiftedNodes);

  // ── Render edges ──
  const renderedLines = renderEdges(flowEdgesSvg, edges, nodeMap);

  // ── Animations ──
  initNodeAnimations(renderedNodeEls);
  initEdgeAnimations(renderedLines);

  // ── Fallback: show all nodes if gsap/ScrollTrigger not available ──
  if (!window.gsap || !window.ScrollTrigger) {
    renderedNodeEls.forEach(function ({ el }) { el.style.opacity = '1'; });
    renderedLines.forEach(function (line) { line.style.opacity = '1'; });
  }

  // ─── View Toggle ─────────────────────────────────────────
  initViewToggle();
});

function initViewToggle() {
    var btns = document.querySelectorAll('.view-btn');
    var flowMain = document.querySelector('.flow-wrapper');
    var gridMain = document.querySelector('.grid-wrapper');
    var gridRendered = false;

    if (!btns.length || !flowMain || !gridMain) return;

    btns.forEach(function(btn) {
      btn.addEventListener('click', function() {
        var view = btn.dataset.view;
        btns.forEach(function(b) {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        if (view === 'flow') {
          flowMain.style.display = '';
          gridMain.style.display = 'none';
        } else {
          flowMain.style.display = 'none';
          gridMain.style.display = '';
          if (!gridRendered) {
            renderGridView();
            gridRendered = true;
          }
        }
      });
    });

    function renderGridView() {
      if (!window.COURSE_DATA) return;
      var container = document.getElementById('grid-sections');
      if (!container) return;

      var sectionNames = {
        'foundations': 'Foundations',
        'llms': 'LLMs',
        'prompt-engineering': 'Prompt Engineering',
        'ai-tools': 'AI Tools & Frameworks',
        'embeddings': 'Embeddings & Vector Databases',
        'rag': 'Retrieval Augmented Generation',
        'multimodal': 'Multimodal AI',
        'agents': 'AI Agents',
        'deployment': 'Deployment & Production'
      };

      var num = 1;
      var progress = JSON.parse(localStorage.getItem('ai-course-progress') || '[]');

      for (var key in window.COURSE_DATA) {
        var topics = window.COURSE_DATA[key];
        var section = document.createElement('div');
        section.className = 'grid-section';

        var header = document.createElement('div');
        header.className = 'grid-section-header';
        header.innerHTML = '<span class="grid-section-num">0' + num + '</span><h2 class="grid-section-title">' + (sectionNames[key] || key) + '</h2>';
        section.appendChild(header);

        var grid = document.createElement('div');
        grid.className = 'grid-topics';

        topics.forEach(function(topic) {
          var card = document.createElement('div');
          card.className = 'grid-card' + (progress.indexOf(topic.slug) > -1 ? ' completed' : '');
          card.setAttribute('data-topic', topic.slug);
          card.setAttribute('role', 'button');
          card.setAttribute('tabindex', '0');

          var tag = topic.tags && topic.tags[0] ? '<span class="grid-card-tag">' + topic.tags[0] + '</span>' : '';
          card.innerHTML = tag + '<h3 class="grid-card-title">' + topic.title + '</h3><p class="grid-card-desc">' + (topic.description || '') + '</p>';

          card.addEventListener('click', function() {
            if (window.openTopic) window.openTopic(topic.slug);
          });
          card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              if (window.openTopic) window.openTopic(topic.slug);
            }
          });

          grid.appendChild(card);
        });

        section.appendChild(grid);
        container.appendChild(section);
        num++;
      }
    }
}
