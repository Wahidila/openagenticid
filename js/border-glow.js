/**
 * Border Glow (ReactBits) — vanilla JS
 * Glowing gradient border on .pricing-card that follows cursor direction
 * and intensifies near edges. Brand color: orange (#FF5600).
 */
(function () {
  function initBorderGlow(card) {
    var rect = null;

    function refresh() {
      rect = card.getBoundingClientRect();
    }

    card.addEventListener('mouseenter', refresh);

    card.addEventListener('mousemove', function (e) {
      if (!rect) refresh();
      var x = ((e.clientX - rect.left) / rect.width) * 100;
      var y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--glow-x', x + '%');
      card.style.setProperty('--glow-y', y + '%');
    });
  }

  function init() {
    document.querySelectorAll('.pricing-card, .final-cta-inner').forEach(initBorderGlow);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Re-init when pricing panel toggles (cards swapped in/out)
  window.__initBorderGlow = init;
})();
