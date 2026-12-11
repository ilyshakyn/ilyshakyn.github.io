// Язык сайта: RU или EN.
// Порядок выбора: ?lang=en / #en в адресе → выбор пользователя (переключатель) → язык браузера.
(function () {
  var RU_LANGS = ['ru', 'be', 'kk', 'ky', 'uz', 'tg'];
  var root = document.documentElement;

  function fromUrl() {
    var m = location.search.match(/[?&]lang=(ru|en)\b/);
    if (m) return m[1];
    if (location.hash === '#en' || location.hash === '#ru') return location.hash.slice(1);
    return null;
  }
  function saved() {
    try { return localStorage.getItem('lang'); } catch (e) { return null; }
  }
  function fromBrowser() {
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
    var primary = String(list[0]).toLowerCase().split('-')[0];
    return RU_LANGS.indexOf(primary) >= 0 ? 'ru' : 'en';
  }

  function apply(lang) {
    root.setAttribute('data-lang', lang);
    root.lang = lang;
    var t = root.getAttribute('data-title-' + lang);
    if (t) document.title = t;
    var d = root.getAttribute('data-desc-' + lang);
    var meta = document.querySelector('meta[name="description"]');
    if (d && meta) meta.setAttribute('content', d);
    var btns = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('active', btns[i].getAttribute('data-set-lang') === lang);
    }
  }

  var initial = fromUrl() || saved();
  if (initial !== 'ru' && initial !== 'en') initial = fromBrowser();
  apply(initial);

  document.addEventListener('DOMContentLoaded', function () {
    apply(root.getAttribute('data-lang'));
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-set-lang]');
      if (!b) return;
      e.preventDefault();
      var lang = b.getAttribute('data-set-lang');
      try { localStorage.setItem('lang', lang); } catch (err) {}
      if (location.hash === '#en' || location.hash === '#ru') {
        history.replaceState(null, '', location.pathname + location.search);
      }
      apply(lang);
    });
  });
})();
