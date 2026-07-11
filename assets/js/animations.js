/* ==========================================================================
   BIDSBRIDGE — ANIMATIONS.JS
   Pointer-reactive button glow + small decorative interactions.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  document.querySelectorAll('.btn').forEach(function (btn) {
    btn.addEventListener('pointermove', function (e) {
      var r = btn.getBoundingClientRect();
      btn.style.setProperty('--rx', ((e.clientX - r.left) / r.width * 100) + '%');
      btn.style.setProperty('--ry', ((e.clientY - r.top) / r.height * 100) + '%');
    });
  });

  /* Tilt-lite on ledger cards */
  document.querySelectorAll('.ledger-card[data-tilt]').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = 'translateY(-4px) rotateX(' + (py * -3) + 'deg) rotateY(' + (px * 3) + 'deg)';
    });
    card.addEventListener('pointerleave', function () {
      card.style.transform = '';
    });
  });

});
