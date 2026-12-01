(function () {
  // Footer year
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Scroll reveal
  var reveal = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveal.forEach(function (el) { io.observe(el); });
  } else {
    reveal.forEach(function (el) { el.classList.add('in'); });
  }

  // Card spotlight follows the pointer
  document.querySelectorAll('.card').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  // Contact form (contact page only)
  var form = document.getElementById('contact-form');
  if (!form) return;

  var thanks = document.querySelector('.thanks');
  var status = form.querySelector('.status');
  var button = form.querySelector('button[type="submit"]');
  var label = button.querySelector('.label');

  function showError(text) {
    status.textContent = text;
    status.className = 'status error';
  }

  form.addEventListener('submit', async function (event) {
    event.preventDefault();

    button.disabled = true;
    label.textContent = 'Sending…';
    status.textContent = '';
    status.className = 'status';

    try {
      var response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      });
      var result = await response.json();

      if (response.ok && result.success) {
        form.reset();
        form.hidden = true;
        thanks.hidden = false;
        thanks.focus();
      } else {
        showError(result.message || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      showError('Your message could not be sent. Please check your connection and try again.');
    } finally {
      button.disabled = false;
      label.textContent = 'Send message';
    }
  });
})();
