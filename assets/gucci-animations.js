/**
 * Billyunayr Gucci Luxury Motion Architecture
 * Powered by GSAP 3 & ScrollTrigger
 * 
 * Elegant, cinematic micro-interactions designed for high-fashion digital storefronts.
 */
(function() {
  'use strict';

  function initLuxuryAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      setTimeout(initLuxuryAnimations, 60);
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // Respect reduced motion accessibility setting
    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    var isDesktop = window.innerWidth >= 900;

    /* ------------------------------------------------------------------------
       1. Header Cinematic Entrance
       ------------------------------------------------------------------------ */
    var header = document.querySelector('.gucci-header-sticky-wrapper');
    if (header) {
      gsap.fromTo(header, 
        { y: -25, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 0.15 }
      );
    }

    /* ------------------------------------------------------------------------
       2. Hero Banner Entrance (Homepage)
       ------------------------------------------------------------------------ */
    var heroBanner = document.querySelector('.banner__content');
    var heroImg = document.querySelector('.banner__media img, .banner__media video');
    if (heroBanner) {
      gsap.fromTo(heroBanner,
        { y: 35, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.5, ease: 'power3.out', delay: 0.3 }
      );
    }
    if (heroImg && isDesktop) {
      gsap.fromTo(heroImg,
        { scale: 1.06 },
        { scale: 1.0, duration: 2.2, ease: 'power2.out' }
      );
    }

    /* ------------------------------------------------------------------------
       3. Category Spotlight: Staggered Upward Float
       ------------------------------------------------------------------------ */
    var spotlightCards = gsap.utils.toArray('.gucci-spotlight-card');
    if (spotlightCards.length > 0) {
      gsap.fromTo(spotlightCards,
        { y: 45, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gucci-spotlight-grid',
            start: 'top 85%',
            once: true
          }
        }
      );
    }

    /* ------------------------------------------------------------------------
       4. 100vh Split Editorial Duo (Bags & Hoodies):
          - Parallax depth on images (Desktop)
          - Frosted Card Entrance
       ------------------------------------------------------------------------ */
    var splitSection = document.querySelector('.gucci-split-hero-section');
    if (splitSection) {
      var splitCards = gsap.utils.toArray('.gucci-split-content');
      if (splitCards.length > 0) {
        gsap.fromTo(splitCards,
          { y: 45, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.3,
            stagger: 0.16,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: splitSection,
              start: 'top 75%',
              once: true
            }
          }
        );
      }

      if (isDesktop) {
        var splitImgs = gsap.utils.toArray('.gucci-split-img');
        splitImgs.forEach(function(img) {
          gsap.fromTo(img,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: 'none',
              scrollTrigger: {
                trigger: splitSection,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.2
              }
            }
          );
        });
      }
    }

    /* ------------------------------------------------------------------------
       5. Featured Products Carousel:
          - Header reveal
          - Card stagger entrance
       ------------------------------------------------------------------------ */
    var featuredHeader = document.querySelector('.gucci-featured-header-row');
    if (featuredHeader) {
      gsap.fromTo(featuredHeader,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: featuredHeader,
            start: 'top 85%',
            once: true
          }
        }
      );
    }

    var carouselCards = gsap.utils.toArray('.gucci-carousel-card');
    if (carouselCards.length > 0) {
      gsap.fromTo(carouselCards.slice(0, 5),
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.gucci-carousel-viewport',
            start: 'top 85%',
            once: true
          }
        }
      );
    }

    /* ------------------------------------------------------------------------
       6. Fabric Craftsmanship / The House Codes:
          - Left macro image cinematic settle
          - Right editorial quote & pillars stagger
       ------------------------------------------------------------------------ */
    var craftsmanshipSection = document.querySelector('.gucci-craft-section');
    if (craftsmanshipSection) {
      var craftImg = craftsmanshipSection.querySelector('.gucci-craft-img');
      var craftContent = craftsmanshipSection.querySelector('.gucci-craft-content');
      var craftPillars = craftsmanshipSection.querySelectorAll('.gucci-craft-pillar');

      if (craftImg && isDesktop) {
        gsap.fromTo(craftImg,
          { scale: 1.08, opacity: 0.8 },
          {
            scale: 1.0,
            opacity: 1,
            duration: 1.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: craftsmanshipSection,
              start: 'top 75%',
              once: true
            }
          }
        );
      }

      if (craftContent) {
        gsap.fromTo(craftContent,
          { y: 35, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: craftsmanshipSection,
              start: 'top 70%',
              once: true
            }
          }
        );
      }

      if (craftPillars.length > 0) {
        gsap.fromTo(craftPillars,
          { y: 25, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.0,
            stagger: 0.14,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: craftsmanshipSection,
              start: 'top 65%',
              once: true
            }
          }
        );
      }
    }

    /* ------------------------------------------------------------------------
       7. Campaign Lookbook (The Winter Runway):
          - Studio white card float
          - Parallax depth
       ------------------------------------------------------------------------ */
    var campaignSection = document.querySelector('.gucci-campaign-section');
    if (campaignSection) {
      var campaignCard = campaignSection.querySelector('.gucci-campaign-content');
      var campaignMedia = campaignSection.querySelector('.gucci-campaign-img, .gucci-campaign-video');

      if (campaignCard) {
        gsap.fromTo(campaignCard,
          { y: 50, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1.0,
            duration: 1.4,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: campaignSection,
              start: 'top 70%',
              once: true
            }
          }
        );
      }

      if (campaignMedia && isDesktop) {
        gsap.fromTo(campaignMedia,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: campaignSection,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.5
            }
          }
        );
      }
    }

    /* ------------------------------------------------------------------------
       8. Footer Watermark:
          - Cinematic letter-by-letter wave across "B I L L Y U N A Y R"
       ------------------------------------------------------------------------ */
    var watermarkLetters = gsap.utils.toArray('.gucci-footer-watermark span');
    if (watermarkLetters.length > 0) {
      gsap.fromTo(watermarkLetters,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gucci-footer-watermark',
            start: 'top 92%',
            once: true
          }
        }
      );
    }

    /* ------------------------------------------------------------------------
       9. Maison About Page Micro-Interactions:
          - Hero card entrance
          - Manifesto 2-col reveal & stat numbers
          - House Codes staggered cards
          - Atelier Quote statement fade
          - Runway Archive staggered lookbook
          - Gateway CTA card reveal
       ------------------------------------------------------------------------ */
    var aboutHeroCard = document.querySelector('.about-hero-card');
    if (aboutHeroCard) {
      gsap.fromTo(aboutHeroCard,
        { y: 45, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1.0, duration: 1.4, ease: 'power3.out', delay: 0.2 }
      );
    }

    var manifestoSection = document.querySelector('.about-manifesto-section');
    if (manifestoSection) {
      var manifestoImg = manifestoSection.querySelector('.about-manifesto-media');
      var manifestoContent = manifestoSection.querySelector('.about-manifesto-content');
      var manifestoStats = manifestoSection.querySelectorAll('.about-stat-item');

      if (manifestoImg) {
        gsap.fromTo(manifestoImg,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.3,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: manifestoSection,
              start: 'top 75%',
              once: true
            }
          }
        );
      }

      if (manifestoContent) {
        gsap.fromTo(manifestoContent,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: manifestoSection,
              start: 'top 70%',
              once: true
            }
          }
        );
      }

      if (manifestoStats.length > 0) {
        gsap.fromTo(manifestoStats,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.about-manifesto-stats',
              start: 'top 85%',
              once: true
            }
          }
        );
      }
    }

    var codesCards = gsap.utils.toArray('.about-modern-card, .about-code-column, .about-code-card');
    if (codesCards.length > 0) {
      gsap.fromTo(codesCards,
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-codes-modern-grid, .about-codes-grid',
            start: 'top 80%',
            once: true
          }
        }
      );
    }

    var quoteSection = document.querySelector('.about-quote-section');
    if (quoteSection) {
      var quoteContainer = quoteSection.querySelector('.about-quote-container');
      var quoteWatermark = quoteSection.querySelector('.about-quote-bg-watermark');

      if (quoteContainer) {
        gsap.fromTo(quoteContainer,
          { y: 35, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.3,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: quoteSection,
              start: 'top 75%',
              once: true
            }
          }
        );
      }

      if (quoteWatermark && isDesktop) {
        gsap.fromTo(quoteWatermark,
          { scale: 0.92, opacity: 0 },
          {
            scale: 1.0,
            opacity: 0.035,
            duration: 2.0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: quoteSection,
              start: 'top 85%',
              once: true
            }
          }
        );
      }
    }

    var archiveCards = gsap.utils.toArray('.about-archive-card');
    if (archiveCards.length > 0) {
      gsap.fromTo(archiveCards,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-archive-grid',
            start: 'top 80%',
            once: true
          }
        }
      );
    }

    var gatewayCard = document.querySelector('.about-gateway-card');
    if (gatewayCard) {
      gsap.fromTo(gatewayCard,
        { y: 35, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1.0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gatewayCard,
            start: 'top 80%',
            once: true
          }
        }
      );
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLuxuryAnimations);
  } else {
    initLuxuryAnimations();
  }
})();
