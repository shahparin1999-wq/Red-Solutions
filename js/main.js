// RED SYSTEMS — shared site behaviour

document.addEventListener('DOMContentLoaded', function () {

  // ── FAQ accordion ──────────────────────────────────────────
  document.querySelectorAll('.faq-q').forEach(function (q) {
    q.addEventListener('click', function () {
      var a = q.nextElementSibling;
      var isOpen = q.classList.contains('open');
      // close all others
      document.querySelectorAll('.faq-q.open').forEach(function(oq){
        oq.classList.remove('open');
        if(oq.nextElementSibling) oq.nextElementSibling.classList.remove('open');
      });
      if (!isOpen) {
        q.classList.add('open');
        if (a) a.classList.add('open');
      }
    });
  });

  // ── Mobile nav toggle ──────────────────────────────────────
  var toggle = document.querySelector('.nav-toggle');
  var navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      navLinks.classList.toggle('nav-open');
    });
  }

  // ── Services dropdown — click/tap support ──────────────────
  // On touch/mobile, hover doesn't work reliably.
  // This adds a click toggle for the .has-dropdown item.
  document.querySelectorAll('.has-dropdown').forEach(function (li) {
    var link = li.querySelector(':scope > a');
    if (!link) return;

    link.addEventListener('click', function (e) {
      // On desktop (>880px) let hover handle it; only intercept on mobile
      if (window.innerWidth > 880) return;
      e.preventDefault();
      var isOpen = li.classList.contains('open');
      // close all dropdowns
      document.querySelectorAll('.has-dropdown.open').forEach(function(d){ d.classList.remove('open'); });
      if (!isOpen) li.classList.add('open');
    });
  });

  // Close dropdowns when clicking outside
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.has-dropdown')) {
      document.querySelectorAll('.has-dropdown.open').forEach(function(d){ d.classList.remove('open'); });
    }
  });

  // ── Mobile nav: close when a nav link is clicked ──────────
  if (navLinks) {
    navLinks.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){
        navLinks.classList.remove('nav-open');
      });
    });
  }

  // ── File upload preview (quote/contact form) ───────────────
  var fileInput = document.getElementById('file-input');
  if (fileInput) {
    fileInput.addEventListener('change', function () {
      var list = document.getElementById('file-list');
      var files = Array.from(this.files || []);
      if (list && files.length) {
        list.innerHTML = files.map(function (f) {
          return '<div style="padding:4px 0;border-bottom:1px solid #2a2a2a;color:#888">\u2713 '
            + f.name + ' <span style="color:#555">(' + (f.size / 1024).toFixed(0) + ' KB)</span></div>';
        }).join('');
      }
      var zone = document.getElementById('upload-zone');
      if (zone) zone.style.borderColor = '#C8201A';
    });
  }

});
// Quote/contact form: replace YOUR_FORM_ID in request-a-quote.html with your Formspree endpoint.
