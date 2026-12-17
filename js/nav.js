(function () {
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('site-nav');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', function () {
    var open = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
  });
})();
