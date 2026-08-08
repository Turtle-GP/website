(function () {
  var nav = document.getElementById('siteNav');
  var navToggle = document.getElementById('navToggle');
  var navMobile = document.getElementById('navMobile');
  var backTop = document.getElementById('backTop');

  /* Nav toggle (mobile) */
  navToggle.addEventListener('click', function () {
    navMobile.hidden = !navMobile.hidden;
  });

  navMobile.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') navMobile.hidden = true;
  });

  /* Nav scroll state + back-to-top visibility */
  function onScroll() {
    var y = window.scrollY;
    if (y > 10) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
    if (y > 500) backTop.classList.add('show');
    else backTop.classList.remove('show');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* External links */
  function setLink(id, url) {
    var el = document.getElementById(id);
    if (!el) return;
    if (url && url !== '#') {
      el.href = url;
      el.target = '_blank';
      el.rel = 'noopener';
    } else {
      el.href = '#';
    }
  }

  var panelUrl = window.PANEL_URL || '';
  var docsUrl = window.DOCS_URL || '';
  var ghUrl = window.GITHUB_URL || '';

  ['navPanelLink', 'heroPanelLink', 'ctaPanelLink', 'footerPanelLink', 'footerPanelLink2', 'mobilePanelLink'].forEach(function (id) {
    setLink(id, panelUrl);
  });
  ['navDocsLink', 'footerDocsLink', 'footerDocsLink2', 'mobileDocsLink'].forEach(function (id) {
    setLink(id, docsUrl);
  });
  setLink('ghLink', ghUrl);

  /* Scroll reveal */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  /* Animated counters */
  var counters = document.querySelectorAll('[data-count]');
  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    var duration = 1200;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(eased * target);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(function (el) { el.textContent = el.getAttribute('data-count'); });
  }

  /* FAQ: close others when one opens */
  var faqs = document.querySelectorAll('.faq-item');
  faqs.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (item.open) {
        faqs.forEach(function (other) {
          if (other !== item) other.open = false;
        });
      }
    });
  });
})();
