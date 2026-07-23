/* RED SYSTEMS — main.js */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {

    /* ── Services dropdown ─────────────────────────────────────────
       The dropdown (#services-dropdown) is a sibling of the <ul>,
       not nested inside it. JS-only: no CSS hover involved.
    ──────────────────────────────────────────────────────────────── */
    var trigger  = document.getElementById('services-trigger');
    var dropdown = document.getElementById('services-dropdown');

    function openSD()  { if (dropdown) { dropdown.classList.add('sd-open');    if(trigger) trigger.setAttribute('aria-expanded','true');  } }
    function closeSD() { if (dropdown) { dropdown.classList.remove('sd-open'); if(trigger) trigger.setAttribute('aria-expanded','false'); } }
    function toggleSD(e) { e.preventDefault(); dropdown && dropdown.classList.contains('sd-open') ? closeSD() : openSD(); }

    if (trigger) {
      trigger.addEventListener('click', toggleSD);
      // Desktop: also open on mouseenter, close when mouse leaves both trigger and dropdown
      trigger.addEventListener('mouseenter', function() { if(window.innerWidth > 900) openSD(); });
    }
    if (dropdown) {
      dropdown.addEventListener('mouseleave', function() { if(window.innerWidth > 900) closeSD(); });
    }

    // Close dropdown on any click outside it
    document.addEventListener('click', function (e) {
      if (dropdown && !dropdown.contains(e.target) && e.target !== trigger) {
        closeSD();
      }
    });

    // Close dropdown when a link inside it is clicked
    if (dropdown) {
      dropdown.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', closeSD);
      });
    }

    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeSD();
    });


    /* ── Mobile nav toggle ─────────────────────────────────────────── */
    var mobToggle = document.getElementById('nav-toggle');
    var navLinks  = document.getElementById('nav-links');

    if (mobToggle && navLinks) {
      mobToggle.addEventListener('click', function (e) {
        e.stopPropagation();
        navLinks.classList.toggle('mob-open');
        closeSD();
      });
      // Close mobile nav when a link is tapped
      navLinks.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          navLinks.classList.remove('mob-open');
        });
      });
    }

    // Close mobile nav on outside click
    document.addEventListener('click', function (e) {
      if (navLinks && !navLinks.contains(e.target) && e.target !== mobToggle) {
        navLinks.classList.remove('mob-open');
      }
    });


    /* ── FAQ accordion ─────────────────────────────────────────────── */
    document.querySelectorAll('.faq-q').forEach(function (q) {
      q.addEventListener('click', function () {
        var a = q.nextElementSibling;
        var isOpen = q.classList.contains('open');
        document.querySelectorAll('.faq-q.open').forEach(function (oq) {
          oq.classList.remove('open');
          if (oq.nextElementSibling) oq.nextElementSibling.classList.remove('open');
        });
        if (!isOpen) {
          q.classList.add('open');
          if (a) a.classList.add('open');
        }
      });
    });


    /* ── File upload preview ───────────────────────────────────────── */
    var fileInput = document.getElementById('file-input');
    if (fileInput) {
      fileInput.addEventListener('change', function () {
        var list = document.getElementById('file-list');
        var zone = document.getElementById('upload-zone');
        var files = Array.from(this.files || []);
        if (list && files.length) {
          list.innerHTML = files.map(function (f) {
            return '<div style="padding:4px 0;border-bottom:1px solid #2a2a2a;color:#888">\u2713 '
              + f.name + ' <span style="color:#555">(' + (f.size / 1024).toFixed(0) + ' KB)</span></div>';
          }).join('');
        }
        if (zone) zone.style.borderColor = '#C8201A';
      });
    }


    /* ── Products page: highlight active category on scroll ───────── */
    var prodSections = document.querySelectorAll('.prod-section');
    var catNavItems  = document.querySelectorAll('.catnav-item');
    if (prodSections.length && catNavItems.length) {
      function onProdScroll() {
        var y = window.scrollY + 80;
        prodSections.forEach(function (sec) {
          if (y >= sec.offsetTop && y < sec.offsetTop + sec.offsetHeight) {
            catNavItems.forEach(function (n) { n.classList.remove('active'); });
            var t = document.querySelector('.catnav-item[href="#' + sec.id + '"]');
            if (t) t.classList.add('active');
          }
        });
      }
      window.addEventListener('scroll', onProdScroll, { passive: true });
      onProdScroll();
    }

  }); // end DOMContentLoaded
})();
