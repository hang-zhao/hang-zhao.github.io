// Small behaviours for the whole site:
// 1. the sun/moon button switches between the dark and light colour schemes
//    and remembers the choice in this browser;
// 2. on narrow screens the menu button opens and closes the navigation;
// 3. links to other websites open in a new tab.
(function () {
  var root = document.documentElement;

  // Links to other websites open in a new tab
  document.querySelectorAll('a[href^="http"]').forEach(function (a) {
    if (a.host !== window.location.host) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
  });

  var schemeButton = document.getElementById('schemeToggle');
  if (schemeButton) {
    schemeButton.addEventListener('click', function () {
      var next = root.getAttribute('data-scheme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-scheme', next);
      try { localStorage.setItem('scheme', next); } catch (e) {}
    });
  }

  var menuButton = document.getElementById('menuToggle');
  var nav = document.getElementById('siteNav');
  if (menuButton && nav) {
    var setOpen = function (open) {
      nav.classList.toggle('open', open);
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    menuButton.addEventListener('click', function () {
      setOpen(!nav.classList.contains('open'));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });
  }
})();
