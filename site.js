// Запоминаем язык, который выбрал посетитель: главная откроется на нём
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('[data-set-lang]');
  if (!a) return;
  try { localStorage.setItem('lang', a.getAttribute('data-set-lang')); } catch (err) {}
});
