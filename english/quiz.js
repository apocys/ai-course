/**
 * quiz.js — Inline quiz system for AI Engineer Course
 */
(function () {
  'use strict';

  const QUIZ_KEY = 'ai-course-quiz-progress';

  function getQuizProgress() {
    try { return JSON.parse(localStorage.getItem(QUIZ_KEY) || '{}'); } catch { return {}; }
  }

  function saveQuizProgress(slug, score, total) {
    const p = getQuizProgress();
    p[slug] = { score, total, date: new Date().toISOString() };
    localStorage.setItem(QUIZ_KEY, JSON.stringify(p));
  }

  function esc(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  function renderQuiz(container, slug, questions) {
    if (!questions || !questions.length || container.querySelector('.quiz-container')) return;

    const el = document.createElement('div');
    el.className = 'quiz-container';
    const state = { answers: new Array(questions.length).fill(null), submitted: false };

    el.innerHTML = `<div class="quiz-header"><h3>📝 Knowledge Check</h3><p class="quiz-subtitle">${questions.length} question${questions.length>1?'s':''}</p></div>`;

    questions.forEach((q, qi) => {
      const qEl = document.createElement('div');
      qEl.className = 'quiz-question';
      qEl.dataset.idx = qi;
      let optsHtml = '';
      q.options.forEach((o, oi) => {
        optsHtml += `<button class="quiz-option" data-qi="${qi}" data-oi="${oi}"><span class="quiz-option-letter">${String.fromCharCode(65+oi)}</span> ${esc(o)}</button>`;
      });
      qEl.innerHTML = `<div class="quiz-question-text"><strong>${qi+1}.</strong> ${esc(q.question)}</div><div class="quiz-options">${optsHtml}</div><div class="quiz-explanation" style="display:none">${q.explanation ? '<p>💡 '+esc(q.explanation)+'</p>':''}</div>`;

      qEl.querySelectorAll('.quiz-option').forEach(btn => {
        btn.addEventListener('click', () => {
          if (state.submitted) return;
          qEl.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
          btn.classList.add('selected');
          state.answers[qi] = parseInt(btn.dataset.oi);
        });
      });
      el.appendChild(qEl);
    });

    const submitArea = document.createElement('div');
    submitArea.className = 'quiz-submit-area';
    submitArea.innerHTML = '<button class="quiz-submit-btn">Check Answers</button><div class="quiz-result" style="display:none"></div>';

    submitArea.querySelector('.quiz-submit-btn').addEventListener('click', function() {
      const resultEl = submitArea.querySelector('.quiz-result');

      if (state.submitted) {
        // Reset
        state.submitted = false;
        state.answers.fill(null);
        el.querySelectorAll('.quiz-option').forEach(o => { o.classList.remove('selected','correct','wrong'); o.disabled = false; });
        el.querySelectorAll('.quiz-explanation').forEach(e => e.style.display = 'none');
        el.querySelectorAll('.quiz-question').forEach(q => q.classList.remove('answered-correct','answered-wrong'));
        resultEl.style.display = 'none';
        this.textContent = 'Check Answers';
        return;
      }

      const unanswered = state.answers.filter(a => a === null).length;
      if (unanswered > 0) {
        resultEl.style.display = 'block';
        resultEl.className = 'quiz-result warning';
        resultEl.textContent = `Answer all ${unanswered} remaining question${unanswered>1?'s':''}.`;
        return;
      }

      state.submitted = true;
      let score = 0;

      questions.forEach((q, qi) => {
        const qEl = el.querySelector(`.quiz-question[data-idx="${qi}"]`);
        qEl.querySelectorAll('.quiz-option').forEach((o, oi) => {
          o.disabled = true;
          if (oi === q.correct) o.classList.add('correct');
          if (oi === state.answers[qi] && oi !== q.correct) o.classList.add('wrong');
        });
        if (state.answers[qi] === q.correct) { score++; qEl.classList.add('answered-correct'); }
        else { qEl.classList.add('answered-wrong'); }
        const expl = qEl.querySelector('.quiz-explanation');
        if (expl && q.explanation) expl.style.display = 'block';
      });

      const pct = Math.round((score/questions.length)*100);
      resultEl.style.display = 'block';
      resultEl.className = `quiz-result ${pct>=80?'great':pct>=50?'ok':'needs-work'}`;
      resultEl.innerHTML = pct>=80 ? `🎉 <strong>${score}/${questions.length}</strong> — Excellent!` : pct>=50 ? `👍 <strong>${score}/${questions.length}</strong> — Good! Review explanations above.` : `📚 <strong>${score}/${questions.length}</strong> — Keep studying!`;
      this.textContent = '↺ Try Again';
      saveQuizProgress(slug, score, questions.length);
    });

    el.appendChild(submitArea);
    container.appendChild(el);
  }

  function checkForQuiz() {
    if (!window.COURSE_DATA) return;
    const panel = document.getElementById('panel-content');
    if (!panel) return;
    const body = panel.querySelector('.detail-body');
    if (!body || body.querySelector('.quiz-container')) return;

    const titleEl = panel.querySelector('.detail-title');
    if (!titleEl) return;
    const title = titleEl.textContent.trim();

    for (const topics of Object.values(window.COURSE_DATA)) {
      for (const topic of topics) {
        if (topic.title === title && topic.quiz && topic.quiz.length) {
          renderQuiz(body, topic.slug, topic.quiz);
          return;
        }
      }
    }
  }

  function init() {
    // Multiple observation strategies
    const panelContent = document.getElementById('panel-content');
    if (panelContent) {
      new MutationObserver(() => setTimeout(checkForQuiz, 200)).observe(panelContent, { childList: true, subtree: true });
    }

    const detailPanel = document.getElementById('detail-panel');
    if (detailPanel) {
      new MutationObserver(() => setTimeout(checkForQuiz, 200)).observe(detailPanel, { childList: true, subtree: true });
    }

    window.addEventListener('topicOpen', () => setTimeout(checkForQuiz, 300));
    setInterval(checkForQuiz, 1500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
