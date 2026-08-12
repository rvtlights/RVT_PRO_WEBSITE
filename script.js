(function () {
  // Promo bar dismiss
  var promo = document.getElementById('rvtPromo');
  var promoClose = document.getElementById('rvtPromoClose');
  if (promo && promoClose) {
    promoClose.addEventListener('click', function () {
      promo.classList.add('is-hidden');
    });
  }

  // Sticky header shadow on scroll
  var header = document.getElementById('rvtHeader');
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 8) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Mobile nav toggle
  var navToggle = document.getElementById('rvtNavToggle');
  var mobileNav = document.getElementById('rvtMobileNav');
  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', function () {
      var open = mobileNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    mobileNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mobileNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Footer year
  var yearEl = document.getElementById('rvtYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Scroll reveal
  var revealEls = document.querySelectorAll('.rvt-reveal');
  if (revealEls.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
      );
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('is-in'); });
    }
  }

  // Garland twinkle-light divider (hero)
  var svgNS = 'http://www.w3.org/2000/svg';
  var garlandSvg = document.getElementById('rvtGarlandSvg');
  if (garlandSvg) {
    var colors = ['hsl(43 80% 46%)', 'hsl(142 71% 45%)', 'hsl(0 0% 96%)'];
    var points = [];
    for (var x = 0; x <= 1440; x += 60) {
      var isDip = Math.round(x / 60) % 2 === 1;
      points.push([x, isDip ? 58 : 20]);
    }
    points.forEach(function (pt, i) {
      var color = colors[i % colors.length];
      var delay = (i % 7) * 0.28 + 's';

      var glow = document.createElementNS(svgNS, 'circle');
      glow.setAttribute('cx', pt[0]);
      glow.setAttribute('cy', pt[1]);
      glow.setAttribute('r', 9);
      glow.setAttribute('fill', color);
      glow.setAttribute('opacity', '0.35');
      glow.setAttribute('class', 'rvt-bulb');
      glow.style.animationDelay = delay;
      garlandSvg.appendChild(glow);

      var bulb = document.createElementNS(svgNS, 'circle');
      bulb.setAttribute('cx', pt[0]);
      bulb.setAttribute('cy', pt[1]);
      bulb.setAttribute('r', 5);
      bulb.setAttribute('fill', color);
      bulb.setAttribute('class', 'rvt-bulb');
      bulb.style.animationDelay = delay;
      garlandSvg.appendChild(bulb);
    });
  }

  // FAQ accordion
  document.querySelectorAll('.rvt-faq-item').forEach(function (item) {
    var btn = item.querySelector('button');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('is-open');
      item.classList.toggle('is-open', !isOpen);
      btn.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
    });
  });
})();
