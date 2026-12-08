/**
 * Gucci Luxury Instant Page Navigation (PJAX / SPA)
 * Seamless, zero-reload page transitions for Shopify Dawn
 */
(function () {
  'use strict';

  // Do not run in Shopify Theme Editor (design mode)
  if (window.Shopify && window.Shopify.designMode) return;

  const CACHE = new Map();
  let isNavigating = false;
  let progressBar = null;

  function getProgressBar() {
    if (!progressBar) {
      progressBar = document.createElement('div');
      progressBar.id = 'gucci-spa-progress';
      progressBar.style.cssText =
        'position: fixed; top: 0; left: 0; height: 2.5px; width: 0%; background: linear-gradient(90deg, #ffffff 0%, #d4af37 50%, #ffffff 100%); z-index: 99999999; pointer-events: none; transition: width 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease; opacity: 0; box-shadow: 0 0 8px rgba(255, 255, 255, 0.6);';
      document.body.appendChild(progressBar);
    }
    return progressBar;
  }

  function startProgress() {
    const bar = getProgressBar();
    bar.style.transition = 'width 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease';
    bar.style.opacity = '1';
    bar.style.width = '35%';
    setTimeout(() => {
      if (isNavigating) {
        bar.style.width = '75%';
      }
    }, 120);
  }

  function endProgress() {
    const bar = getProgressBar();
    bar.style.width = '100%';
    setTimeout(() => {
      bar.style.opacity = '0';
      setTimeout(() => {
        bar.style.width = '0%';
      }, 250);
    }, 150);
  }

  function isEligibleLink(anchor) {
    if (!anchor || anchor.tagName !== 'A') return false;
    const href = anchor.getAttribute('href');
    if (!href) return false;

    // Ignore anchors, javascript, tel, mailto
    if (
      href.startsWith('#') ||
      href.startsWith('javascript:') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:')
    ) {
      return false;
    }

    // Ignore downloads & new tabs
    if (anchor.hasAttribute('download') || anchor.target === '_blank') return false;

    // Ignore opt-outs
    if (anchor.hasAttribute('data-no-instant') || anchor.hasAttribute('data-no-spa')) return false;

    try {
      const url = new URL(anchor.href, window.location.href);
      // Same origin check
      if (url.origin !== window.location.origin) return false;

      const path = url.pathname.toLowerCase();
      // Exclude checkout, admin, apps, customer accounts, cdn
      if (
        path.startsWith('/checkout') ||
        path.startsWith('/admin') ||
        path.startsWith('/apps') ||
        path.startsWith('/cart/checkout') ||
        path.startsWith('/account/login') ||
        path.startsWith('/account/logout') ||
        path.includes('/challenge')
      ) {
        return false;
      }

      // If clicking the current page with no hash, ignore
      if (url.pathname === window.location.pathname && url.search === window.location.search) {
        if (!url.hash) return false;
        return false;
      }

      return true;
    } catch (e) {
      return false;
    }
  }

  async function fetchPage(url) {
    // Strip hash for caching
    const cleanUrl = url.split('#')[0];
    if (CACHE.has(cleanUrl)) {
      return CACHE.get(cleanUrl);
    }
    const response = await fetch(cleanUrl, {
      headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'Purpose': 'prefetch'
      }
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const html = await response.text();
    CACHE.set(cleanUrl, html);
    return html;
  }

  // Pre-fetch on hover / touchstart for instant response
  function setupPrefetch() {
    const prefetched = new Set();
    function prefetchAnchor(anchor) {
      if (isEligibleLink(anchor)) {
        const url = anchor.href.split('#')[0];
        if (!prefetched.has(url) && !CACHE.has(url)) {
          prefetched.add(url);
          fetchPage(url).catch(() => {});
        }
      }
    }

    document.addEventListener(
      'mouseover',
      function (e) {
        const a = e.target.closest('a');
        if (a) prefetchAnchor(a);
      },
      { passive: true }
    );

    document.addEventListener(
      'touchstart',
      function (e) {
        const a = e.target.closest('a');
        if (a) prefetchAnchor(a);
      },
      { passive: true }
    );
  }

  // Close any open Gucci drawers or dialogs before navigation
  function closeOpenDrawers() {
    try {
      const searchDialog = document.getElementById('gucci-predictive-search');
      if (searchDialog && searchDialog.open) searchDialog.close();

      const contactDrawer = document.getElementById('contact-drawer');
      if (contactDrawer && contactDrawer.open) contactDrawer.close();

      const mobileDrawer = document.getElementById('mobile-nav-drawer');
      if (mobileDrawer && mobileDrawer.open) mobileDrawer.close();

      document.querySelectorAll('details[open]').forEach((d) => d.removeAttribute('open'));
    } catch (e) {}
  }

  async function navigate(url, pushState = true) {
    if (isNavigating) return;
    isNavigating = true;
    startProgress();

    closeOpenDrawers();

    const currentMain = document.getElementById('MainContent');

    try {
      const html = await fetchPage(url);
      const parser = new DOMParser();
      const newDoc = parser.parseFromString(html, 'text/html');

      const newMain = newDoc.getElementById('MainContent');
      if (!newMain) {
        window.location.href = url;
        return;
      }

      if (document.startViewTransition) {
        document.startViewTransition(() => {
          applyNewPage(newDoc, newMain, url, pushState);
        });
      } else {
        if (currentMain) {
          currentMain.style.transition = 'opacity 0.15s ease';
          currentMain.style.opacity = '0';
        }
        await new Promise((r) => setTimeout(r, 150));
        applyNewPage(newDoc, newMain, url, pushState);
        if (currentMain) {
          currentMain.style.opacity = '1';
        }
      }
    } catch (err) {
      console.warn('SPA Navigation fallback:', err);
      window.location.href = url;
    } finally {
      isNavigating = false;
      endProgress();
    }
  }

  function applyNewPage(newDoc, newMain, url, pushState) {
    // 1. Update Title
    document.title = newDoc.title;

    // 2. Update Body Classes (crucial for .template-index vs internal pages)
    document.body.className = newDoc.body.className;

    // 3. Load any new stylesheets from fetched document
    const currentStylesheets = new Set(
      Array.from(document.querySelectorAll('link[rel="stylesheet"]')).map((l) => l.href)
    );
    newDoc.querySelectorAll('link[rel="stylesheet"]').forEach((link) => {
      if (!currentStylesheets.has(link.href)) {
        const newLink = document.createElement('link');
        newLink.rel = 'stylesheet';
        newLink.href = link.href;
        document.head.appendChild(newLink);
      }
    });

    // 4. Update Main Content
    const currentMain = document.getElementById('MainContent');
    if (currentMain && newMain) {
      currentMain.innerHTML = newMain.innerHTML;
      currentMain.className = newMain.className;
      if (newMain.dataset.template) {
        currentMain.dataset.template = newMain.dataset.template;
      }
    }

    // 5. Push history state
    if (pushState) {
      window.history.pushState({ spa: true, url }, '', url);
    }

    // 6. Scroll window to top
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    // 7. Execute any scripts inside newMain
    if (currentMain) {
      currentMain.querySelectorAll('script').forEach((oldScript) => {
        const newScript = document.createElement('script');
        Array.from(oldScript.attributes).forEach((attr) =>
          newScript.setAttribute(attr.name, attr.value)
        );
        newScript.textContent = oldScript.textContent;
        oldScript.parentNode.replaceChild(newScript, oldScript);
      });
    }

    // 8. Trigger scroll and resize events for header and animations
    window.dispatchEvent(new Event('scroll'));
    window.dispatchEvent(new Event('resize'));

    // 9. Dispatch custom events for Shopify / extensions
    document.dispatchEvent(new CustomEvent('shopify:page:loaded', { detail: { url } }));
    document.dispatchEvent(new CustomEvent('page:loaded'));
  }

  // Intercept click events
  document.addEventListener('click', function (e) {
    const a = e.target.closest('a');
    if (!a) return;

    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }

    if (isEligibleLink(a)) {
      e.preventDefault();
      navigate(a.href, true);
    }
  });

  // Handle browser back/forward buttons
  window.addEventListener('popstate', function () {
    navigate(window.location.href, false);
  });

  // Initialize prefetching
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupPrefetch);
  } else {
    setupPrefetch();
  }
})();
