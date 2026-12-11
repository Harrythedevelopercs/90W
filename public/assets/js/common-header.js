/*mobile menu condition with lenis + parallax */
(function ($) {

    let lenis;
    let lenisInitialized = false;

    document.documentElement.classList.add('is-loading');

    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }


    const pageScrollFrame = document.querySelector('.page-scroll-frame');
    const usingScrollFrame = function () {
        return !!(pageScrollFrame && window.matchMedia('(max-width: 767px)').matches);
    };

    window.scrollTo(0, 0);
    if (pageScrollFrame) {
        pageScrollFrame.scrollTop = 0;
    }
    $('body').addClass('no-scroll');

    // Function to initialize Lenis
    function initializeLenis() {
        if (typeof Lenis === 'undefined' || lenisInitialized) return;

        const excludeLenis = $('body').hasClass('no-lenis');
        const isMobile = window.matchMedia('(max-width: 767px)').matches;

        if (isMobile || excludeLenis) {
            return;
        }

        const isMarketing = $('body').hasClass('marketing');

        if (isMarketing) {

            lenis = new Lenis({
                duration: 1.2,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                smoothWheel: true,
                wheelMultiplier: 1,
                touchMultiplier: 2,
                infinite: false,
            });

            if (typeof gsap !== 'undefined') {
                gsap.ticker.add((time) => {
                    lenis.raf(time * 1000);
                });

                gsap.ticker.lagSmoothing(0);
            }

            if (typeof ScrollTrigger !== 'undefined') {
                lenis.on('scroll', ScrollTrigger.update);
            }

        } else {

            lenis = new Lenis({
                duration: 1.2,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                smoothWheel: true,
                smoothTouch: false,
                wheelMultiplier: 1,
                touchMultiplier: 2,
                infinite: false,
            });

            lenis.on('scroll', handleParallaxScroll);

            function raf(time) {
                if (lenis) {
                    lenis.raf(time);
                }

                requestAnimationFrame(raf);
            }

            requestAnimationFrame(raf);
        }

        lenisInitialized = true;
    }

    function destroyLenis() {
        if (lenisInitialized && lenis) {
            lenis.stop();
        }
    }

    function resumeLenis() {
        if (lenisInitialized && lenis) {
            lenis.start();
        }
    }


    (function () {
      var html   = document.documentElement;
      var body   = document.body;
      var toggle = document.querySelector('[data-menu-toggle]');
      var menu   = document.querySelector('[data-menu]');
      if (!toggle || !menu) return;

      var menuIsOpen = false;
      var menuScrollY = 0;

      var list    = menu.querySelector('.m-site-menu__list');
      var content = menu.querySelector('.m-site-menu__content');
      if (list) menu.style.setProperty('--n', list.children.length);


      var hasCq = !!(window.CSS && CSS.supports && CSS.supports('height', '1cqh'));
      function measure() {
        if (hasCq || !content) return;
        content.style.setProperty('--menu-w', menu.clientWidth + 'px');
        content.style.setProperty('--menu-h', menu.clientHeight + 'px');
      }
      measure();
      window.addEventListener('resize', measure);
      

      function setMenuOpen(next) {
        if (next === menuIsOpen) return;
        menuIsOpen = next;

        if (menuIsOpen) {
            body.classList.add('menu-open');
            destroyLenis();
        } else {
            body.classList.remove('menu-open');
            resumeLenis();
        }

        toggle.setAttribute('aria-expanded', menuIsOpen ? 'true' : 'false');
        toggle.setAttribute('aria-label', menuIsOpen ? 'Close menu' : 'Open menu');
        menu.setAttribute('aria-hidden', menuIsOpen ? 'false' : 'true');
        toggle.classList.toggle('active', menuIsOpen);
        menu.classList.toggle('active', menuIsOpen);
      }

      toggle.addEventListener('click', function () { setMenuOpen(!menuIsOpen); });

      menu.addEventListener('click', function (e) {
        var link = e.target.closest ? e.target.closest('a') : null;
        if (link) { setMenuOpen(false); }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && menuIsOpen) {
          setMenuOpen(false);
          toggle.focus();
        }
      });
    })();




    function initVideoObserver() {
        if (window.disableVideoObserver) return;

        const videos = document.querySelectorAll("video");
        if (!videos.length) return;

        const playPauseVideo = (video) => {
            const rect = video.getBoundingClientRect();
            const visibleHeight = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
            const ratio = visibleHeight / rect.height;

            if (ratio >= 0.25) {
                if (video.dataset.src && !video.src) {
                    video.src = video.dataset.src;
                    video.load();
                }

                video.muted = true;

                if (video.paused) {
                    video.play().catch(() => {});
                }
            } else {
                if (!video.paused) {
                    video.pause();
                }
            }
        };

        videos.forEach(playPauseVideo);

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                playPauseVideo(entry.target);
            });
        }, {
            threshold: 0.25
        });

        videos.forEach((video) => observer.observe(video));
    }

    function handleParallaxScroll() {
        const $parallax = $(".parallax2");
        if (!$parallax.length) return;

        const frameEl = usingScrollFrame() ? pageScrollFrame : null;
        const scrollPosition = lenis && lenisInitialized ? lenis.scroll : (frameEl ? frameEl.scrollTop : $(window).scrollTop());
        const windowHeight = $(window).height();

        $parallax.each(function() {
            const $el = $(this);
            const offset = frameEl
                ? ($el[0].getBoundingClientRect().top - frameEl.getBoundingClientRect().top + frameEl.scrollTop)
                : $el.offset().top;
            const speed = $el.data('speed');
            const yPos = -(scrollPosition - offset) / speed;

            if (scrollPosition + windowHeight >= offset && offset + $el.height() >= scrollPosition) {
                $el.css('transform', 'translateY(' + yPos + 'px)');
            }
        });
    }

    initializeLenis();

    destroyLenis();

    if (usingScrollFrame() && typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.defaults({ scroller: pageScrollFrame });
    }

    let parallaxRAFPending = false;
    $(window).on('scroll.parallax', function() {
        if (!lenisInitialized && !parallaxRAFPending) {
            parallaxRAFPending = true;
            requestAnimationFrame(function() {
                handleParallaxScroll();
                parallaxRAFPending = false;
            });
        }
    });

    if (pageScrollFrame) {
        pageScrollFrame.addEventListener('scroll', function() {
            if (!lenisInitialized && !parallaxRAFPending) {
                parallaxRAFPending = true;
                requestAnimationFrame(function() {
                    handleParallaxScroll();
                    parallaxRAFPending = false;
                });
            }
        }, { passive: true });
    }

    $(window).on('load.parallax resize.parallax', function() {
        if (!lenisInitialized) {
            handleParallaxScroll();
        }
    });

    $(window).on('load', function () {
        setTimeout(function () {
            document.documentElement.classList.remove('is-loading');
            $('body').removeClass('no-scroll');

            window.scrollTo(0, 0);
            if (pageScrollFrame) {
                pageScrollFrame.scrollTop = 0;
            }

            var menu = document.querySelector('[data-menu]');
            if (!menu || !menu.classList.contains('active')) {
                resumeLenis();
            }

            if (typeof ScrollTrigger !== 'undefined') {
                ScrollTrigger.refresh();
            }

            initVideoObserver();
        }, 100);
    });

    ['gesturestart', 'gesturechange', 'gestureend'].forEach(function (eventName) {
        document.addEventListener(eventName, function (event) {
            event.preventDefault();
        }, { passive: false });
    });

    document.addEventListener('touchstart', function (event) {
        if (event.touches.length > 1) {
            event.preventDefault();
        }
    }, { passive: false });

    document.addEventListener('touchmove', function (event) {
        if (event.touches.length > 1) {
            event.preventDefault();
        }
    }, { passive: false });

    let lastTouchEnd = 0;
    document.addEventListener('touchend', function (event) {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
            event.preventDefault();
        }
        lastTouchEnd = now;
    }, { passive: false });

})(jQuery);