/**
 * playground.js — In-browser code execution for AI Engineer Course
 *
 * Detects code blocks in topic detail panels and adds:
 * - "▶ Run" button for executable code (Python via Pyodide, JS native)
 * - Inline output panel showing execution results
 * - "Edit & Run" mode expanding into a full playground
 */

(function () {
  'use strict';

  let pyodideReady = false;
  let pyodideLoading = false;
  let pyodideInstance = null;
  const PYODIDE_CDN = 'https://cdn.jsdelivr.net/pyodide/v0.27.5/full/';

  function detectLanguage(codeBlock) {
    const code = codeBlock.querySelector('code') || codeBlock;
    const classes = code.className || '';
    const text = code.textContent || '';

    // FIRST: Check if code uses third-party packages that can't run in browser
    // This must run before any class-based detection
    const API_PATTERNS = /\b(import\s+(openai|anthropic|google\.generativeai|cohere|mistralai|replicate|langchain|llama_index|llamaindex|pinecone|weaviate|qdrant|chromadb|lancedb|transformers|torch|tensorflow|huggingface_hub|together|groq|fireworks)|from\s+(openai|anthropic|google|cohere|mistralai|replicate|langchain|llama_index|llamaindex|pinecone|weaviate|qdrant_client|chromadb|lancedb|transformers|torch|tensorflow|huggingface_hub|together|groq|fireworks)\s+import|client\s*=\s*(OpenAI|Anthropic|Groq|Together)\(|api_key|OPENAI_API_KEY|ANTHROPIC_API_KEY)\b/m;
    if (API_PATTERNS.test(text)) return 'python-api';

    // Shell/config/data formats (never runnable)
    if (/lang(uage)?-bash|lang(uage)?-shell|bash|shell/i.test(classes)) return 'bash';
    if (/lang(uage)?-json/i.test(classes)) return 'json';
    if (/^(\$|#!\/bin|sudo |apt |npm |pip install|curl |ssh |docker |kubectl )/m.test(text)) return 'bash';
    if (/^\s*[\[{]/.test(text) && /[\]}]\s*$/.test(text)) return 'json';

    // Class-based language detection (for runnable code)
    if (/lang(uage)?-python|python/i.test(classes)) return 'python';
    if (/lang(uage)?-javascript|lang(uage)?-js|javascript/i.test(classes)) return 'javascript';

    // Content-based detection (for runnable code without classes)
    if (/^(import |from |def |class |print\()/m.test(text)) return 'python';
    if (/^(const |let |var |function |import \{|console\.)/m.test(text)) return 'javascript';

    return 'unknown';
  }

  function isRunnable(lang) {
    return lang === 'python' || lang === 'javascript';
  }

  async function loadPyodide() {
    if (pyodideReady) return pyodideInstance;
    if (pyodideLoading) {
      return new Promise((resolve) => {
        const check = setInterval(() => {
          if (pyodideReady) { clearInterval(check); resolve(pyodideInstance); }
        }, 200);
      });
    }
    pyodideLoading = true;
    try {
      if (!window.loadPyodide) {
        await new Promise((resolve, reject) => {
          const script = document.createElement('script');
          script.src = PYODIDE_CDN + 'pyodide.js';
          script.onload = resolve;
          script.onerror = reject;
          document.head.appendChild(script);
        });
      }
      pyodideInstance = await window.loadPyodide({ indexURL: PYODIDE_CDN });
      pyodideReady = true;
      return pyodideInstance;
    } catch (err) {
      pyodideLoading = false;
      throw err;
    }
  }

  async function runPython(code) {
    const pyodide = await loadPyodide();
    let output = '';
    pyodide.setStdout({ batched: (text) => { output += text + '\n'; } });
    pyodide.setStderr({ batched: (text) => { output += '[stderr] ' + text + '\n'; } });
    try {
      const result = await pyodide.runPythonAsync(code);
      if (result !== undefined && result !== null && !output.trim()) output = String(result);
      return { success: true, output: output.trim() || '(no output)' };
    } catch (err) {
      return { success: false, output: output + '\n' + err.message };
    }
  }

  function runJavaScript(code) {
    let output = '';
    const origLog = console.log;
    const origWarn = console.warn;
    const origError = console.error;
    console.log = (...args) => { output += args.map(a => typeof a === 'object' ? JSON.stringify(a, null, 2) : String(a)).join(' ') + '\n'; };
    console.warn = (...args) => { output += '[warn] ' + args.join(' ') + '\n'; };
    console.error = (...args) => { output += '[error] ' + args.join(' ') + '\n'; };
    try {
      const result = new Function(code)();
      if (result !== undefined && !output.trim()) output = String(result);
      return { success: true, output: output.trim() || '(no output)' };
    } catch (err) {
      return { success: false, output: output + '\n' + err.message };
    } finally {
      console.log = origLog;
      console.warn = origWarn;
      console.error = origError;
    }
  }

  function esc(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function generateSimOutput(code) {
    if (/chat\.completions|messages\.create/i.test(code)) return '{"role": "assistant", "content": "Paris is the capital of France, known as the City of Light."}';
    if (/embed/i.test(code)) return '{"data": [{"embedding": [0.0023, -0.0091, 0.0156, ...], "index": 0}]}';
    if (/moderation/i.test(code)) return '{"flagged": false, "categories": {"hate": false, "violence": false}}';
    return '{"status": "ok", "result": "..."}';
  }

  function createPlaygroundUI(codeBlock, lang) {
    const wrapper = document.createElement('div');
    wrapper.className = 'playground-wrapper';
    const code = (codeBlock.querySelector('code') || codeBlock).textContent;
    const langLabel = lang === 'python-api' ? 'Python (API)' : lang.charAt(0).toUpperCase() + lang.slice(1);
    const canRun = isRunnable(lang);
    const isApi = lang === 'python-api';

    const toolbar = document.createElement('div');
    toolbar.className = 'playground-toolbar';
    toolbar.innerHTML = `
      <span class="playground-lang">${langLabel}</span>
      <div class="playground-actions">
        ${canRun ? `<button class="playground-btn playground-run"><span class="playground-btn-icon">▶</span> Run</button><button class="playground-btn playground-edit">✎ Edit</button>` : ''}
        ${isApi ? `<button class="playground-btn playground-simulate">⚡ Simulate</button>` : ''}
        <button class="playground-btn playground-copy">📋 Copy</button>
      </div>`;

    const codeDisplay = codeBlock.cloneNode(true);
    codeDisplay.className = 'playground-code';
    const editor = document.createElement('textarea');
    editor.className = 'playground-editor';
    editor.value = code;
    editor.style.display = 'none';
    editor.spellcheck = false;
    const outputPanel = document.createElement('div');
    outputPanel.className = 'playground-output';
    outputPanel.style.display = 'none';

    wrapper.append(toolbar, codeDisplay, editor, outputPanel);
    codeBlock.parentNode.replaceChild(wrapper, codeBlock);

    // Handlers
    wrapper.querySelector('.playground-run')?.addEventListener('click', async function() {
      const src = editor.style.display !== 'none' ? editor.value : code;
      outputPanel.style.display = 'block';
      outputPanel.className = 'playground-output loading';
      outputPanel.innerHTML = lang === 'python' ? '<span class="playground-spinner">⏳</span> Loading Python runtime...' : '<span class="playground-spinner">⏳</span> Running...';
      this.disabled = true;
      try {
        const r = lang === 'python' ? await runPython(src) : runJavaScript(src);
        outputPanel.className = `playground-output ${r.success ? 'success' : 'error'}`;
        outputPanel.innerHTML = `<pre>${esc(r.output)}</pre>`;
      } catch (err) {
        outputPanel.className = 'playground-output error';
        outputPanel.innerHTML = `<pre>${esc(err.message)}</pre>`;
      }
      this.disabled = false;
    });

    wrapper.querySelector('.playground-edit')?.addEventListener('click', function() {
      const editing = editor.style.display !== 'none';
      editor.style.display = editing ? 'none' : 'block';
      codeDisplay.style.display = editing ? '' : 'none';
      this.innerHTML = editing ? '✎ Edit' : '✕ Close';
      if (!editing) editor.style.height = Math.max(150, editor.scrollHeight) + 'px';
    });

    wrapper.querySelector('.playground-copy')?.addEventListener('click', async function() {
      try { await navigator.clipboard.writeText(code); } catch { /* fallback */ }
      this.innerHTML = '✓ Copied!';
      setTimeout(() => this.innerHTML = '📋 Copy', 2000);
    });

    wrapper.querySelector('.playground-simulate')?.addEventListener('click', function() {
      outputPanel.style.display = 'block';
      outputPanel.className = 'playground-output simulated';
      outputPanel.innerHTML = `<div class="playground-simulated-header">⚡ Simulated Output</div><pre>${generateSimOutput(code)}</pre><p class="playground-api-note">💡 To run this yourself, you'll need an API key from the provider.</p>`;
    });
  }

  function enhanceCodeBlocks(container) {
    if (!container) return;
    const codeBlocks = container.querySelectorAll('pre:not(.playground-code)');
    codeBlocks.forEach(block => {
      if (block.closest('.playground-wrapper')) return;
      const lang = detectLanguage(block);
      if (lang === 'bash' || lang === 'json' || lang === 'html' || lang === 'unknown') {
        // Just add copy button
        if (!block.querySelector('.playground-copy-solo')) {
          block.style.position = 'relative';
          const btn = document.createElement('button');
          btn.className = 'playground-copy-solo';
          btn.textContent = '📋';
          btn.onclick = async () => {
            try { await navigator.clipboard.writeText((block.querySelector('code')||block).textContent); } catch {}
            btn.textContent = '✓';
            setTimeout(() => btn.textContent = '📋', 2000);
          };
          block.appendChild(btn);
        }
        return;
      }
      createPlaygroundUI(block, lang);
    });
  }

  // Hook: watch for panel content changes using multiple strategies
  function init() {
    // Strategy 1: MutationObserver on panel-content
    const panelContent = document.getElementById('panel-content');
    if (panelContent) {
      const obs = new MutationObserver(() => {
        const body = panelContent.querySelector('.detail-body');
        if (body) setTimeout(() => enhanceCodeBlocks(body), 80);
      });
      obs.observe(panelContent, { childList: true, subtree: true });
    }

    // Strategy 2: Also watch detail-panel
    const detailPanel = document.getElementById('detail-panel');
    if (detailPanel) {
      const obs2 = new MutationObserver(() => {
        const body = detailPanel.querySelector('.detail-body');
        if (body && !body.querySelector('.playground-wrapper')) {
          setTimeout(() => enhanceCodeBlocks(body), 80);
        }
      });
      obs2.observe(detailPanel, { childList: true, subtree: true });
    }

    // Strategy 3: Hook into the openTopic event
    window.addEventListener('topicOpen', (e) => {
      setTimeout(() => {
        const body = document.querySelector('.detail-body');
        if (body) enhanceCodeBlocks(body);
      }, 150);
    });

    // Strategy 4: Periodic check (fallback)
    setInterval(() => {
      const body = document.querySelector('.detail-body');
      if (body && body.querySelector('pre:not(.playground-code)') && !body.querySelector('.playground-wrapper')) {
        enhanceCodeBlocks(body);
      }
    }, 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
