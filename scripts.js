/* MEB Shared Scripts — scripts.js */
(function () {
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Sticky nav ── */
  var nav = document.getElementById('nav');
  function onScroll() { if(nav) nav.classList.toggle('on', window.scrollY > 50); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── Burger / Drawer ── */
  var burger = document.getElementById('burger');
  var drawer = document.getElementById('drawer');
  if (burger && drawer) {
    burger.addEventListener('click', function () {
      var open = drawer.classList.toggle('open');
      burger.setAttribute('aria-expanded', open);
      var s = burger.querySelectorAll('span');
      if (open) {
        s[0].style.transform = 'rotate(45deg) translate(5px,5px)';
        s[1].style.opacity = '0';
        s[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
      } else {
        s[0].style.transform = ''; s[1].style.opacity = ''; s[2].style.transform = '';
      }
    });
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        drawer.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        var s = burger.querySelectorAll('span');
        s[0].style.transform = ''; s[1].style.opacity = ''; s[2].style.transform = '';
      });
    });
  }

  /* ── Scroll Reveal ── */
  var els = document.querySelectorAll('[data-r]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('vis'); });
  }

  /* ── Smooth scroll for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); window.scrollTo({ top: t.offsetTop - 80, behavior: 'smooth' }); }
    });
  });

  /* ── Marquee: pause on hover, respect reduced motion ── */
  var track = document.getElementById('track');
  if (track && prefersReduced) {
    track.style.animation = 'none';
  }

  /* ── Contact form: basic client-side feedback ── */
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('[type="submit"]');
      btn.textContent = 'Sending…';
      btn.disabled = true;
      setTimeout(function () {
        btn.textContent = 'Message Sent ✓';
        btn.style.background = '#059669';
        form.reset();
      }, 1500);
    });
  }

  /* ═══════════════════════════════════════════════
     TEXTILE ANIMATIONS — auto-inject
     ═══════════════════════════════════════════════ */

  /* ── 1. Fabric weave overlay ── */
  if (!prefersReduced && !document.querySelector('.fabric-weave')) {
    var weave = document.createElement('div');
    weave.className = 'fabric-weave';
    weave.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(weave, document.body.firstChild);
  }

  /* ── 2. Stitch-line dividers between .sec sections ── */
  (function injectStitchDividers() {
    var svgNS = 'http://www.w3.org/2000/svg';
    var sections = document.querySelectorAll('.sec, .marquee-section, .cta-sec');
    var footer = document.querySelector('.footer');

    // Insert dividers between consecutive sections
    var allBlocks = [];
    sections.forEach(function (s) { allBlocks.push(s); });
    if (footer) allBlocks.push(footer);

    for (var i = 1; i < allBlocks.length; i++) {
      var prev = allBlocks[i];
      // Don't duplicate
      if (prev.previousElementSibling && prev.previousElementSibling.classList &&
          prev.previousElementSibling.classList.contains('stitch-divider')) continue;

      var div = document.createElement('div');
      div.className = 'stitch-divider';
      div.setAttribute('aria-hidden', 'true');

      var svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('viewBox', '0 0 600 32');
      svg.setAttribute('preserveAspectRatio', 'none');

      var path = document.createElementNS(svgNS, 'path');
      path.setAttribute('d', 'M30 16 C150 8 450 8 570 16');
      path.setAttribute('class', 'stitch-path');

      var needle = document.createElementNS(svgNS, 'circle');
      needle.setAttribute('cx', '30');
      needle.setAttribute('cy', '16');
      needle.setAttribute('r', '3');
      needle.setAttribute('class', 'stitch-needle');

      // Animate needle along the path
      if (!prefersReduced) {
        needle.style.offsetPath = 'path("M30 16 C150 8 450 8 570 16")';
        needle.style.offsetDistance = '0%';
        needle.style.animation = 'none';
      }

      svg.appendChild(path);
      svg.appendChild(needle);
      div.appendChild(svg);
      prev.parentNode.insertBefore(div, prev);
    }

    // Observe and trigger sew animation
    if (!prefersReduced && 'IntersectionObserver' in window) {
      var stitchObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !entry.target.classList.contains('sewn')) {
            entry.target.classList.add('sewn');
            stitchObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.3 });
      document.querySelectorAll('.stitch-divider').forEach(function (el) {
        stitchObs.observe(el);
      });
    } else if (!prefersReduced) {
      // No IO support — just draw them
      setTimeout(function () {
        document.querySelectorAll('.stitch-divider').forEach(function (el) {
          el.classList.add('sewn');
        });
      }, 500);
    }
  })();

  /* ── 3. Needle & thread on CTA buttons ── */
  if (!prefersReduced) {
    document.querySelectorAll('.btn-accent').forEach(function (btn) {
      btn.classList.add('btn-stitch');
    });
  }

  /* ── 4. Hem-edge on info cards ── */
  if (!prefersReduced) {
    document.querySelectorAll('.why, .info-card-lt, .mv-card').forEach(function (card) {
      card.classList.add('hem-edge');
    });
    document.querySelectorAll('.info-card').forEach(function (card) {
      card.classList.add('hem-double');
    });
    // Topstitch on the CTA section
    var ctaSec = document.querySelector('.cta-sec');
    if (ctaSec) ctaSec.classList.add('topstitch');
  }

  /* ── 5. Measuring tape on stat values ── */
  if (!prefersReduced) {
    // Wrap hero stat values in tape-measure spans
    document.querySelectorAll('.hstat-val').forEach(function (el) {
      if (!el.querySelector('.tape-measure')) {
        var original = el.innerHTML;
        el.innerHTML = '<span class="tape-measure">' + original + '</span>';
      }
    });
    // Wrap stat-card values
    document.querySelectorAll('.stat-val, .stat-val-dk').forEach(function (el) {
      if (!el.closest('.tape-measure') && !el.querySelector('.tape-measure')) {
        var original = el.innerHTML;
        el.innerHTML = '<span class="tape-measure">' + original + '</span>';
      }
    });

    // Observe tape-measures and trigger the measured animation
    if ('IntersectionObserver' in window) {
      var tapeObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('measured');
            tapeObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.3 });
      document.querySelectorAll('.tape-measure').forEach(function (el) {
        tapeObs.observe(el);
      });
    } else {
      setTimeout(function () {
        document.querySelectorAll('.tape-measure').forEach(function (el) {
          el.classList.add('measured');
        });
      }, 400);
    }
  }
})();
