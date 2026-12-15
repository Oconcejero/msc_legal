(function () {
  var saved = localStorage.getItem('msc_legal_lang');
  var browserLang = (navigator.language || 'es').toLowerCase().startsWith('en') ? 'en' : 'es';
  var current = saved || browserLang;
  document.documentElement.setAttribute('data-lang', current);

  window.toggleLang = function () {
    var next = document.documentElement.getAttribute('data-lang') === 'es' ? 'en' : 'es';
    document.documentElement.setAttribute('data-lang', next);
    localStorage.setItem('msc_legal_lang', next);
    updateButtons(next);
  };

  function updateButtons(lang) {
    document.querySelectorAll('.lang-toggle').forEach(function (btn) {
      btn.textContent = lang === 'es' ? '🇬🇧 EN' : '🇪🇸 ES';
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    updateButtons(current);
  });
})();
