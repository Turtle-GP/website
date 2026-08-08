(function () {
  var navToggle = document.getElementById('navToggle');
  var navMobile = document.getElementById('navMobile');

  navToggle.addEventListener('click', function () {
    navMobile.hidden = !navMobile.hidden;
  });

  navMobile.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      navMobile.hidden = true;
    }
  });

  function setLink(id, url, fallback) {
    var el = document.getElementById(id);
    if (!el) return;
    if (url && url !== '#') {
      el.href = url;
      if (el.getAttribute('target') === null) {
        el.target = '_blank';
        el.rel = 'noopener';
      }
    } else {
      el.href = fallback || '#';
    }
  }

  var panelUrl = window.PANEL_URL || '';
  var docsUrl = window.DOCS_URL || '';

  setLink('navPanelLink', panelUrl, '#');
  setLink('heroPanelLink', panelUrl, '#');
  setLink('ctaPanelLink', panelUrl, '#');
  setLink('footerPanelLink', panelUrl, '#');
  setLink('mobilePanelLink', panelUrl, '#');

  setLink('navDocsLink', docsUrl, '#');
  setLink('footerDocsLink', docsUrl, '#');
  setLink('mobileDocsLink', docsUrl, '#');
})();
