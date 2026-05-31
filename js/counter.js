(function() {
  /* Counter animation */
  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function animateCounter(el, target, prefix, suffix, duration) {
    var start = 0;
    var startTime = null;

    // For zero values, skip animation
    if (target === 0) {
      el.textContent = (prefix || '') + '0' + (suffix || '');
      return;
    }

    // For non-numeric values, skip animation
    if (isNaN(target)) {
      el.textContent = (prefix || '') + target + (suffix || '');
      return;
    }

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var current = Math.floor(easeOutCubic(progress) * target);
      el.textContent = (prefix || '') + current.toLocaleString('id-ID') + (suffix || '');
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = (prefix || '') + target.toLocaleString('id-ID') + (suffix || '');
      }
    }

    requestAnimationFrame(step);
  }

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var el = entry.target;
        var target = parseFloat(el.getAttribute('data-counter'));
        var suffix = el.getAttribute('data-counter-suffix') || '';
        var prefix = el.getAttribute('data-counter-prefix') || '';
        var duration = parseInt(el.getAttribute('data-counter-duration') || '1200', 10);

        if (prefersReducedMotion) {
          el.textContent = prefix + target.toLocaleString('id-ID') + suffix;
        } else {
          animateCounter(el, target, prefix, suffix, duration);
        }
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.3 });

  counters.forEach(function(el) {
    observer.observe(el);
  });
})();
