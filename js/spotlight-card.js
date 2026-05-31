/**
 * SpotlightCard (ReactBits port, vanilla JS)
 * Applies a cursor-following radial spotlight to .stats-item cards.
 * Brand spotlight color: orange (#FF5600).
 */
(function () {
  var SPOTLIGHT_COLOR = 'rgba(255, 86, 0, 0.25)';
  var HOVER_OPACITY = 0.6;

  function initSpotlight(card) {
    // Inject spotlight overlay
    var spot = document.createElement('div');
    spot.className = 'stats-item__spotlight';
    card.insertBefore(spot, card.firstChild);

    var rect = null;

    function refreshRect() {
      rect = card.getBoundingClientRect();
    }

    card.addEventListener('mouseenter', function () {
      refreshRect();
      spot.style.opacity = HOVER_OPACITY;
    });

    card.addEventListener('mouseleave', function () {
      spot.style.opacity = '0';
    });

    card.addEventListener('mousemove', function (e) {
      if (!rect) refreshRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      spot.style.background =
        'radial-gradient(circle at ' + x + 'px ' + y + 'px, ' + SPOTLIGHT_COLOR + ', transparent 80%)';
    });
  }

  function init() {
    var cards = document.querySelectorAll('.stats-item');
    cards.forEach(initSpotlight);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
