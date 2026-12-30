/**
 * pricing.js - CREWIIFY Pricing Page Controller
 * Renders the 8 plain-language terms cards and handles accessible
 * Technical / Creative plan switching with keyboard navigation.
 */

(function () {
  'use strict';

  function initPricingPage() {
    var isGitHubPages = window.location.hostname.endsWith('github.io');
    var isLocalStatic = window.location.hostname === '127.0.0.1' ||
      window.location.hostname === 'localhost' ||
      window.location.protocol === 'file:';
    if (isGitHubPages || isLocalStatic) {
      var pathParts = window.location.pathname.split('/').filter(Boolean);
      var repoPrefix = isGitHubPages && pathParts.length > 0 ? '/' + pathParts[0] + '/' : '';
      document.querySelectorAll('.pricing-page main a[href^="/"], .pricing-page .footer a[href^="/"]').forEach(function (link) {
        var href = link.getAttribute('href');
        if (!href) return;
        if (href === '/') {
          link.setAttribute('href', repoPrefix + 'index.html');
        } else {
          var clean = href.replace(/^\//, '').replace(/\/$/, '');
          var target = clean.endsWith('.html') ? clean : clean + '.html';
          link.setAttribute('href', repoPrefix + target);
        }
      });
    }

    var termsContainer = document.getElementById('pricingTerms');
    if (termsContainer) {
      var icon = function (d) {
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
      };

      var terms = [
        ['<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>', 'Billed upfront on the 1st', 'Start mid-month and you prepay only the rest of that month.'],
        ['<path d="M4 12a8 8 0 1 0 2.3-5.7"/><path d="M4 4v4h4"/>', '5 hours roll over', 'Unused hours on a 20-hour plan carry over one month. Dedicated hours don\'t.'],
        ['<path d="M5 20V10M12 20V4M19 20v-7"/>', 'Monthly hours report', 'See where every hour went at the end of each month.'],
        ['<path d="M12 3v18M17 7.5c0-1.9-2.2-3-5-3s-5 1.1-5 3.2 2.2 2.8 5 3.3 5 1.3 5 3.5-2.2 3.2-5 3.2-5-1.2-5-3"/>', 'Extras at cost', 'Links, stock footage, plugins and ad spend, with no markup.'],
        ['<path d="M8 7h11M8 12h11M8 17h7M4 7h.01M4 12h.01M4 17h.01"/>', '30 days notice', 'On 20-hour and dedicated plans. No lock-in beyond that.'],
        ['<path d="M12 3l8 4v5c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V7z"/>', 'Your brand on everything', 'We stay invisible. Every deliverable carries your name.'],
        ['<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>', 'NDA and non-solicitation', 'We never approach your clients, now or later.'],
        ['<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', 'A PM on US hours', 'Your project manager works in your time zone.']
      ];

      termsContainer.innerHTML = terms.map(function (item) {
        return '<article class="pricing-term">' + icon(item[0]) + '<h3 class="pricing-term__title">' + item[1] + '</h3><p class="pricing-term__desc">' + item[2] + '</p></article>';
      }).join('');
    }

    var sets = {
      tech: {
        note: 'Paid ads, web development and SEO, at $35 an hour.',
        p1: '$249',
        p1u: 'and up',
        p1r: 'Websites from $249, SEO from $395 a month',
        p1a: 'Websites paid upfront, SEO billed each 30-day cycle',
        p2: '$700',
        p2r: "That's $35 an hour",
        p2a: 'Mix ads, web and SEO tasks in one plan',
        p3: '$1,999',
        p3r: 'A full-time technical specialist'
      },
      crea: {
        note: 'Graphic design and video editing, at $20 an hour.',
        p1: '$35',
        p1u: 'a reel',
        p1r: 'Social media management $499 a month per client',
        p1a: 'Pay per reel, or monthly for social media',
        p2: '$400',
        p2r: "That's $20 an hour",
        p2a: 'Mix design and video tasks in one plan',
        p3: '$1,299',
        p3r: 'A full-time designer or video editor'
      }
    };

    var switchGroup = document.querySelector('.pricing-switch__group');
    var switchNote = document.getElementById('sw-note');
    var buttons = document.querySelectorAll('.pricing-switch__group button[data-k]');

    if (!switchGroup || !switchNote || buttons.length === 0) return;

    function showPlanSet(key) {
      var data = sets[key];
      if (!data) return;

      switchNote.textContent = data.note;

      var fields = document.querySelectorAll('[data-f]');
      fields.forEach(function (el) {
        var fieldKey = el.getAttribute('data-f');
        if (data[fieldKey] !== undefined) {
          el.textContent = data[fieldKey];
        }
      });

      buttons.forEach(function (btn) {
        btn.setAttribute('aria-pressed', String(btn.getAttribute('data-k') === key));
      });
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        showPlanSet(btn.getAttribute('data-k'));
      });
    });

    switchGroup.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      var activeBtn = switchGroup.querySelector('[aria-pressed="true"]');
      var nextKey = activeBtn && activeBtn.getAttribute('data-k') === 'tech' ? 'crea' : 'tech';
      showPlanSet(nextKey);
      var targetBtn = switchGroup.querySelector('[data-k="' + nextKey + '"]');
      if (targetBtn) targetBtn.focus();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPricingPage);
  } else {
    initPricingPage();
  }
})();
