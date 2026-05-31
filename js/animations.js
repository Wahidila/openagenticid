/**
 * animations.js — CommandCode-inspired scroll reveal system
 * Uses IntersectionObserver + custom animation triggers
 */
(function() {
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Base observer for .reveal, .flicker, .stagger-*, etc ── */
  var animClasses = [
    'reveal',
    'flicker',
    'flicker-scale',
    'stagger-children',
    'stagger-up',
    'card-entrance',
    'stat-flicker',
    'badge-pop',
    'heading-reveal',
    'line-reveal'
  ];

  var animSelector = '.' + animClasses.join(', .');

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -10% 0px'
  });

  function initReveal() {
    var elements = document.querySelectorAll(animSelector);
    elements.forEach(function(el) {
      if (prefersReducedMotion) {
        el.classList.add('visible');
        return;
      }
      observer.observe(el);
    });
  }

  /* ── Terminal code line reveal ── */
  function initCodeLineReveal() {
    var codeWindows = document.querySelectorAll('.code-window[data-animate]');
    codeWindows.forEach(function(win) {
      var lines = win.querySelectorAll('.code-line-reveal');
      if (!lines.length) return;

      if (prefersReducedMotion) {
        lines.forEach(function(l) { l.classList.add('visible'); });
        return;
      }

      var winObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            revealLines(lines);
            winObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });

      winObserver.observe(win);
    });
  }

  function revealLines(lines) {
    lines.forEach(function(line, i) {
      setTimeout(function() {
        line.classList.add('visible');
      }, 150 + i * 100);
    });
  }

  /* ── Init all ── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      initReveal();
      initCodeLineReveal();
    });
  } else {
    initReveal();
    initCodeLineReveal();
  }

  /* ── Expose for dynamic content ── */
  window.__initAnimations = function() {
    initReveal();
    initCodeLineReveal();
  };
})();
