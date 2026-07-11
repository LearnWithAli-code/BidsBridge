/* ==========================================================================
   BIDSBRIDGE — MAIN.JS
   Mobile nav, scroll reveal, animated counters, active nav highlighting.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ---- Mobile menu ---- */
  var burger = document.getElementById('burger');
  if (burger) {
    burger.addEventListener('click', function () {
      document.body.classList.toggle('menu-open');
    });
  }
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1080) document.body.classList.remove('menu-open');
  });

  /* ---- Reveal on scroll ---- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

  /* ---- Animated stat counters ---- */
  var counters = document.querySelectorAll('[data-count]');
  var counterIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      counterIO.unobserve(entry.target);
      var el = entry.target;
      var target = parseInt(el.getAttribute('data-count'), 10);
      var suffix = el.getAttribute('data-suffix') || '';
      var dur = 1100, start = performance.now();
      function tick(now) {
        var p = Math.min(1, (now - start) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.5 });
  counters.forEach(function (c) { counterIO.observe(c); });

  /* ---- Active nav link (by current page) ---- */
  var here = (location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('nav.links a, .mobile-panel-inner a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === here || (here === '' && href === 'index.html')) a.classList.add('active');
  });

  /* ---- FAQ single-open behaviour (optional, non-blocking) ---- */
  document.querySelectorAll('.faq').forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) {
        document.querySelectorAll('.faq[open]').forEach(function (o) {
          if (o !== d) o.removeAttribute('open');
        });
      }
    });
  });

});
