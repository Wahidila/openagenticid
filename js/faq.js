(function() {
  var questions = document.querySelectorAll('.faq-item');

  questions.forEach(function(item) {
    var trigger = item.querySelector('.faq-question');
    if (!trigger) return;

    trigger.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        item.open = !item.open;
      }
    });
  });

  var hash = window.location.hash;
  if (hash) {
    var target = document.querySelector(hash);
    if (target && target.classList.contains('faq-item')) {
      target.open = true;
    }
  }
})();
