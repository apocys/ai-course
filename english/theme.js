(function () {
  var STORAGE_KEY = 'ai-course-theme';
  var root = document.documentElement;

  function preferredTheme() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (_) {}
    return 'dark';
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    try { localStorage.setItem(STORAGE_KEY, theme); } catch (_) {}
    document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
      button.textContent = theme === 'light' ? '☀️' : '🌙';
      button.setAttribute('aria-label', theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
      button.setAttribute('title', theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
    });
  }

  window.CourseTheme = {
    get: function () { return root.getAttribute('data-theme') || preferredTheme(); },
    set: applyTheme,
    toggle: function () { applyTheme(window.CourseTheme.get() === 'light' ? 'dark' : 'light'); }
  };

  applyTheme(preferredTheme());

  document.addEventListener('DOMContentLoaded', function () {
    applyTheme(window.CourseTheme.get());
    document.addEventListener('click', function (event) {
      if (event.target.closest('[data-theme-toggle]')) window.CourseTheme.toggle();
    });
  });
})();
