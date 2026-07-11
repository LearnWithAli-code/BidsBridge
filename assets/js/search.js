/* ==========================================================================
   BIDSBRIDGE — SEARCH.JS
   Lightweight keyword router across the multi-page site.
   ========================================================================== */

(function () {
  var searchMap = [
    { keys: ['home', 'start'], url: 'index.html' },
    { keys: ['about', 'capacity', 'why', 'team story', 'company'], url: 'about.html' },
    { keys: ['service', 'proposal', 'vendor', 'registration', 'rfq', 'procurement', 'bid review'], url: 'services.html' },
    { keys: ['solution', 'pricing', 'package', 'starter', 'growth', 'enterprise', 'price', 'cost', 'plan'], url: 'solutions.html' },
    { keys: ['industr', 'market', 'saudi', 'qatar', 'uae', 'oman', 'kuwait', 'libya', 'iraq', 'bahrain', 'mena', 'oil', 'gas', 'epc'], url: 'industries.html' },
    { keys: ['work', 'portfolio', 'project', 'case stud'], url: 'our-work.html' },
    { keys: ['team', 'people', 'staff', 'consultant'], url: 'our-team.html' },
    { keys: ['contact', 'email', 'location', 'karachi', 'whatsapp', 'faq', 'question'], url: 'contact.html' }
  ];

  function runSearch(q) {
    q = (q || '').trim().toLowerCase();
    if (!q) return;
    var hit = searchMap.find(function (m) {
      return m.keys.some(function (k) { return q.includes(k) || k.includes(q); });
    });
    var url = hit ? hit.url : 'services.html';
    window.location.href = url;
  }

  document.querySelectorAll('#siteSearch, .mobile-search input').forEach(function (inp) {
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { runSearch(inp.value); }
    });
  });
})();
