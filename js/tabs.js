(function() {
  /* Copy buttons */
  var copyBtns = document.querySelectorAll('[data-copy]');
  copyBtns.forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      var text = btn.getAttribute('data-copy');
      var original = btn.innerHTML;

      function success() {
        btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="12" height="12"><polyline points="20 6 9 17 4 12"></polyline></svg> Copied';
        setTimeout(function() { btn.innerHTML = original; }, 2000);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(success).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }

      function fallbackCopy() {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); success(); } catch(_) {}
        document.body.removeChild(ta);
      }
    });
  });

  /* Model provider filter tabs */
  var modelTabs = document.querySelectorAll('.provider-tab');
  var modelCards = document.querySelectorAll('.model-card');
  if (modelTabs.length && modelCards.length) {
    modelTabs.forEach(function(tab) {
      tab.addEventListener('click', function() {
        modelTabs.forEach(function(t) {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');

        var filter = tab.getAttribute('data-filter');
        modelCards.forEach(function(card) {
          var provider = card.getAttribute('data-provider');
          var tier = card.getAttribute('data-tier');
          var show = false;

          if (filter === 'all') show = true;
          else if (filter === 'free') show = tier === 'free';
          else if (filter === 'anthropic') show = provider === 'anthropic';
          else if (filter === 'openai') show = provider === 'openai';
          else if (filter === 'google') show = provider === 'google';
          else if (filter === 'others') show = provider === 'others';

          card.style.display = show ? '' : 'none';
        });
      });
    });
  }

  /* Pricing Panel Toggle (Bulanan vs Harian) */
  var pricingBtns = document.querySelectorAll('.pricing-toggle-btn');
  if (pricingBtns.length) {
    pricingBtns.forEach(function(btn) {
      btn.addEventListener('click', function() {
        pricingBtns.forEach(function(b) {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        var period = btn.getAttribute('data-pricing');
        document.querySelectorAll('.pricing-panels').forEach(function(panel) {
          panel.classList.toggle('active', panel.getAttribute('data-panel') === period);
        });
      });
    });
  }

  /* Compat tool tabs (visual only) */
  var compatTools = document.querySelectorAll('.compat-tool');
  if (compatTools.length) {
    compatTools.forEach(function(tool) {
      tool.addEventListener('click', function() {
        compatTools.forEach(function(t) {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tool.classList.add('active');
        tool.setAttribute('aria-selected', 'true');
      });
    });
  }
})();
