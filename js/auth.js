/**
 * auth.js — shared logic for login/register pages + login popup modal
 * - Password show/hide toggle
 * - Inline validation (on blur + submit)
 * - Submit loading state
 * - Login popup modal open/close (triggered by [data-open-login])
 */
(function () {
  /* ── Password toggle ── */
  function initPasswordToggles(scope) {
    (scope || document).querySelectorAll('.password-toggle').forEach(function (btn) {
      if (btn._bound) return;
      btn._bound = true;
      btn.addEventListener('click', function () {
        var wrap = btn.closest('.form-password');
        var input = wrap && wrap.querySelector('.form-input');
        if (!input) return;
        var show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        btn.setAttribute('aria-label', show ? 'Sembunyikan password' : 'Tampilkan password');
        btn.querySelector('.eye-open').style.display = show ? 'none' : '';
        btn.querySelector('.eye-closed').style.display = show ? '' : 'none';
      });
    });
  }

  /* ── Validation helpers ── */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError(input, msg) {
    input.classList.add('error');
    var err = input.closest('.form-group') && input.closest('.form-group').querySelector('.form-error');
    if (err) {
      err.textContent = msg;
      err.classList.add('show');
    }
  }

  function clearError(input) {
    input.classList.remove('error');
    var err = input.closest('.form-group') && input.closest('.form-group').querySelector('.form-error');
    if (err) err.classList.remove('show');
  }

  function validateField(input) {
    var v = input.value.trim();
    var type = input.dataset.validate;

    if (input.required && !v) {
      setError(input, input.dataset.errorRequired || 'Wajib diisi');
      return false;
    }
    if (type === 'email' && v && !EMAIL_RE.test(v)) {
      setError(input, 'Format email tidak valid');
      return false;
    }
    if (type === 'password' && v && v.length < 8) {
      setError(input, 'Password minimal 8 karakter');
      return false;
    }
    if (type === 'name' && v && v.length < 2) {
      setError(input, 'Nama terlalu pendek');
      return false;
    }
    if (input.dataset.match) {
      var other = document.getElementById(input.dataset.match);
      if (other && v !== other.value) {
        setError(input, 'Password tidak cocok');
        return false;
      }
    }
    clearError(input);
    return true;
  }

  function initForm(form) {
    if (!form || form._bound) return;
    form._bound = true;

    var fields = form.querySelectorAll('.form-input[data-validate]');
    fields.forEach(function (input) {
      input.addEventListener('blur', function () { validateField(input); });
      input.addEventListener('input', function () {
        if (input.classList.contains('error')) validateField(input);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;
      var firstInvalid = null;
      fields.forEach(function (input) {
        if (!validateField(input)) {
          valid = false;
          if (!firstInvalid) firstInvalid = input;
        }
      });

      if (!valid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Submit loading state (demo — no backend)
      var submitBtn = form.querySelector('[type="submit"]');
      if (submitBtn) {
        submitBtn.setAttribute('data-loading', 'true');
        submitBtn.disabled = true;
      }

      // Simulate request, then show success / redirect placeholder
      setTimeout(function () {
        if (form.dataset.success === 'modal') {
          showModalSuccess(form);
        } else {
          // On a real app: submit to backend / redirect
          if (submitBtn) {
            submitBtn.removeAttribute('data-loading');
            submitBtn.disabled = false;
          }
          var note = form.querySelector('.form-submit-note');
          if (note) note.textContent = 'Demo: form valid & siap dikirim ke backend.';
        }
      }, 1200);
    });
  }

  function showModalSuccess(form) {
    var modal = form.closest('.auth-modal-inner');
    if (!modal) return;
    var formBlock = modal.querySelector('.auth-modal-form');
    var success = modal.querySelector('.auth-modal-success');
    if (formBlock) formBlock.classList.add('hide');
    if (success) success.classList.add('show');
  }

  /* ── Login popup modal ── */
  function initModal() {
    var backdrop = document.getElementById('login-modal');
    if (!backdrop) return;
    var modal = backdrop.querySelector('.auth-modal');
    var closeBtns = backdrop.querySelectorAll('[data-close-login]');
    var lastFocused = null;

    function open() {
      lastFocused = document.activeElement;
      backdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
      var firstInput = backdrop.querySelector('input, button');
      if (firstInput) setTimeout(function () { firstInput.focus(); }, 100);
    }

    function close() {
      backdrop.classList.remove('open');
      document.body.style.overflow = '';
      if (lastFocused) lastFocused.focus();
    }

    // Triggers
    document.querySelectorAll('[data-open-login]').forEach(function (trigger) {
      trigger.addEventListener('click', function (e) {
        e.preventDefault();
        open();
      });
    });

    closeBtns.forEach(function (btn) {
      btn.addEventListener('click', close);
    });

    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) close();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && backdrop.classList.contains('open')) close();
    });

    window.__openLoginModal = open;
    window.__closeLoginModal = close;
  }

  /* ── Init ── */
  function init() {
    initPasswordToggles();
    document.querySelectorAll('.auth-form, .auth-modal-form form').forEach(initForm);
    initModal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
