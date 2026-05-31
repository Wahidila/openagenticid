(function() {
  var navbar = document.querySelector('.navbar');
  var navLinks = document.querySelectorAll('.navbar-link');
  var sections = document.querySelectorAll('section[id]');

  function onScroll() {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    var scrollPos = window.scrollY + 120;
    sections.forEach(function(section) {
      var top = section.offsetTop;
      var height = section.offsetHeight;
      var id = section.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function(link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var toggle = document.querySelector('.navbar-toggle');
  var mobileMenu = document.querySelector('.mobile-menu');
  var backdrop = document.querySelector('.mobile-backdrop');
  var body = document.body;

  function openMenu() {
    mobileMenu.classList.add('open');
    backdrop.classList.add('open');
    body.style.overflow = 'hidden';
    toggle.setAttribute('aria-expanded', 'true');
  }

  function closeMenu() {
    mobileMenu.classList.remove('open');
    backdrop.classList.remove('open');
    body.style.overflow = '';
    toggle.setAttribute('aria-expanded', 'false');
  }

  if (toggle) {
    toggle.addEventListener('click', function() {
      if (mobileMenu.classList.contains('open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  if (backdrop) {
    backdrop.addEventListener('click', closeMenu);
  }

  document.querySelectorAll('.mobile-menu-link').forEach(function(link) {
    link.addEventListener('click', closeMenu);
  });

  document.querySelectorAll('.mobile-menu-actions .btn').forEach(function(btn) {
    btn.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      closeMenu();
      toggle.focus();
    }
  });
})();
