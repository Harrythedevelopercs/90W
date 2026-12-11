(function ($) {
    "use strict";
    jQuery(document).ready(function ($) {
        let vh = window.innerHeight * 0.01;
        //        $(".preloader-inner").css("height","calc(var(--vh, 1vh) * 100)");
        document.documentElement.style.setProperty('--vh', `${vh}px`);

        window.addEventListener('resize', () => {
            // We execute the same script as before
            let vh = window.innerHeight * 0.01;
            document.documentElement.style.setProperty('--vh', `${vh}px`);
        });
        if ($('.banner-71Three-slides').length) {
            //Slider code
            var slideIndex = 0;
            showSlides();

            function showSlides() {
                var i;
                var slides = document.getElementsByClassName("banner-71Three-slides");
                $(slides).removeClass("active-slide");
                slideIndex++;


                if (slideIndex > slides.length) {
                    slideIndex = 1;
                }


                slides[slideIndex - 1].style.display = "block";
                var activeslidecontainer = slides[slideIndex - 1];
                var activeslides = $(activeslidecontainer).data("scene");
                $(".slideshow-container").attr('data-active-scene', activeslides);
                $(activeslidecontainer).addClass("active-slide");

                var i;
                for (i = 0; i < slides.length; i++) {
                    var activeslideindex = (slideIndex - 1) + i;
                    var activearrival = (0 + i);
                    var activedepurture = (slides.length - i);
                    if (activedepurture >= slides.length) {
                        activedepurture = 0;
                    }
                    if (activeslideindex >= slides.length) {
                        activeslideindex = (i + slideIndex) - (slides.length + 1);
                    }
                    $(slides[activeslideindex]).attr('data-arrival-index', activearrival);
                    $(slides[activeslideindex]).attr('data-depurture-index', activedepurture);

                }





                setTimeout(showSlides, 7000);
            }
        }

        function noscroll() {
            window.scrollTo(0, 0);
        }

        // Nav code
        $('.menu-btn').on("click", function () {
            $('header').addClass("opened");
            window.addEventListener('scroll', noscroll);
            return false;
        });
        $('ul.main li a').on("click", function () {
            if (!$(this).hasClass("has-submenu")) {
                $('header').removeClass("opened");
            }

        });
        $('.close-btn').on("click", function () {
            window.removeEventListener('scroll', noscroll);
            $('header').removeClass("opened");
            return false;
        });
        $('.blurred').on("click", function () {
            window.removeEventListener('scroll', noscroll);
            $('header').removeClass("opened");
            return false;
        });
        //        $('.main-nav-wrapper').on("click", function () {
        //            $('header').addClass("opened");
        //            return false;
        //        });
        //        $('.main-nav-wrapper a').on("click", function () {
        //            alert("a");
        //            window.removeEventListener('scroll', noscroll);
        //            $('header').removeClass("opened");
        //            return true;
        ////        });
        //            $(document).on("click",'header.opened',function() {
        //                window.removeEventListener('scroll', noscroll);
        //            $('header').removeClass("opened");
        //            return false;
        //        });

        $('.has-submenu').click(function () {
            var menuname = $(this).text();
            var target = ".submenu-" + menuname;
            $('.primary-menu').addClass("slideddown");
            $(target).addClass("slidedup");
        });
        $('.submenu-close').click(function () {
            var targetselect = $(this).parent().get(0).classList[1];
            var target = "." + targetselect;
            $('.primary-menu').removeClass("slideddown");
            $(target).removeClass("slidedup");
        });





        //Homeslider nav
        var pslideIndex = 0;
        $('.arrow-right').on("click", function () {
            portfolioSlides();

        });
        $('.arrow-left').on("click", function () {
            var act = $('.background-slide[data-depurture-index="0"]');
            var tot = document.getElementsByClassName("background-slide");
            var ind = $(tot).index(act);
            if (ind == 0) {
                pslideIndex = 2;
            }

            if (ind == 1) {
                pslideIndex = 0;
            }

            if (ind == 2) {
                pslideIndex = 1;
            }
            portfolioSlides();
        });
        portfolioSlides();

        function portfolioSlides() {
            var i;
            var pslides = document.getElementsByClassName("background-slide");
            pslideIndex++;

            if (pslideIndex > pslides.length) {
                pslideIndex = 1;
            }
            for (i = 0; i < pslides.length; i++) {

                var pactiveslideindex = (pslideIndex - 1) + i;

                var pactivearrival = (0 + i);
                var pactivedepurture = (pslides.length - i);
                if (pactivedepurture >= pslides.length) {
                    pactivedepurture = 0;
                }
                if (pactiveslideindex >= pslides.length) {
                    pactiveslideindex = (i + pslideIndex) - (pslides.length + 1);
                }
                $(pslides[pactiveslideindex]).attr('data-arrival-index', pactivearrival);
                $(pslides[pactiveslideindex]).attr('data-depurture-index', pactivedepurture);

            }

            var dur2 = setTimeout(portfolioSlides, 5000);
            $('.arrow-right').on("click", function () {
                clearTimeout(dur2);

            });
            $('.arrow-left').on("click", function () {
                clearTimeout(dur2);

            });

        }


        var pfslideIndex = 0;
        $('.arrow-right').on("click", function () {
            pfortfolioSlides();
        });
        $('.arrow-left').on("click", function () {
            var act = $('.foreground-slide[data-depurture-index="0"]');
            var tot = document.getElementsByClassName("foreground-slide");
            var ind = $(tot).index(act);
            if (ind == 0) {
                pfslideIndex = 5;
            }

            if (ind == 1) {
                pfslideIndex = 0;
            }

            if (ind == 2) {
                pfslideIndex = 1;
            }

            if (ind == 3) {
                pfslideIndex = 2;
            }

            if (ind == 4) {
                pfslideIndex = 3;
            }

            if (ind == 5) {
                pfslideIndex = 4;
            }


            pfortfolioSlides();
        });
        pfortfolioSlides();

        function pfortfolioSlides() {
            var i;
            var pfslides = document.getElementsByClassName("foreground-slide");
            pfslideIndex++;

            if (pfslideIndex > pfslides.length) {
                pfslideIndex = 1;
            }

            for (i = 0; i < pfslides.length; i++) {

                var pfactiveslideindex = (pfslideIndex - 1) + i;

                var pfactivearrival = (0 + i);
                var pfactivedepurture = (pfslides.length - i);
                if (pfactivedepurture >= pfslides.length) {
                    pfactivedepurture = 0;
                }
                if (pfactiveslideindex >= pfslides.length) {
                    pfactiveslideindex = (i + pfslideIndex) - (pfslides.length + 1);
                }
                $(pfslides[pfactiveslideindex]).attr('data-arrival-index', pfactivearrival);
                $(pfslides[pfactiveslideindex]).attr('data-depurture-index', pfactivedepurture);

            }



            var dur3 = setTimeout(pfortfolioSlides, 5000);
            $('.arrow-right').on("click", function () {
                clearTimeout(dur3);

            });
            $('.arrow-left').on("click", function () {
                clearTimeout(dur3);

            });
        }

        //Aos scripts

        AOS.init({});
        //Parallax
        if (document.getElementById('scene') != null) {
            var scene = document.getElementById('scene');
            var parallaxInstance = new Parallax(scene);
        }
        if (document.getElementById('scene2') != null) {
            var scene2 = document.getElementById('scene2');
            var parallaxInstance2 = new Parallax(scene2);
        }
        if (document.getElementById('scene3') != null) {
            var scene3 = document.getElementById('scene3');
            var parallaxInstance3 = new Parallax(scene3);
        }
        // Hidden element fix

        function doOnOrientationChange() {
            function foreground() {
                var fimgs = $('.foreground-slide[data-depurture-index="0"] img');
                var fwidth = fimgs.width();
                var fheight = fimgs.height();
                $('.foreground-portfolio').css({
                    "width": fwidth,
                    "height": fheight
                });
            }

            function background() {
                var btimgs = $('.background-slide[data-arrival-index="0"] img');
                var btwidth = btimgs.width();
                var btheight = btimgs.height();
                $('.background-portfolio').css({
                    "width": btwidth,
                    "height": btheight
                });
            }
            var winheight = $(window).height();
            if (winheight < 400) {

                foreground();
                background();

            }


            foreground();
            background();





            function injectStyles5(rule) {
                var div = $("<div />", {
                    html: '&shy;<style>' + rule + '</style>'
                }).appendTo("body");
            }
            injectStyles5('.phone, .email {font-size: 14px !important;}a.phone {margin-left: 30px;}a.email {margin-left: 0px !important;}.banner-contact-info {left: 0px;}');

        }
        window.addEventListener('orientationchange', doOnOrientationChange);

        function loader() {
            $("#loader .loader-img").css({
                "opacity": "0"
            });
        }
        setTimeout(loader, 1000);

        function loadershade() {
            $("#loader .bottomHalf").css({
                "height": "0%"
            });
            $("#loader .topHalf").css({
                "height": "0%"
            });


        }
        setTimeout(loadershade, 1600);

        function loaderhide() {
            $("#loader").css({
                "display": "none"
            });
        }
        setTimeout(loaderhide, 2400);
        //Range slider
        var sheet = document.createElement('style'),
            $rangeInput = $('.range input'),
            prefs = ['webkit-slider-runnable-track', 'moz-range-track', 'ms-track'];

        document.body.appendChild(sheet);

        var getTrackStyle = function (el) {
            var curVal = el.value,
                val = (curVal - 1) * 16.666666667,
                style = '';

            // Set active label
            $('.range-labels li').removeClass('active selected');

            var curLabel = $('.range-labels').find('li:nth-child(' + curVal + ')');

            curLabel.addClass('active selected');
            curLabel.prevAll().addClass('selected');



            return style;
        }

        function injectStyles(rule) {
            var div = $("<div />", {
                html: '&shy;<style>' + rule + '</style>'
            }).appendTo("body");
        }

        $(".range-labels li").each(function (index) {
            var index2 = (index + 1);
            var mf = (7 * index - 30);
            var mf2 = (7 * index - 28);
            var sel = ".range-labels li:nth-child(" + index2 + ")::before{right:" + mf2 + "px;}";
            injectStyles(sel);
            var sel2 = ".range-labels li:nth-child(" + index2 + ") span{right:" + mf + "px;}";
            injectStyles(sel2);
        });
        $rangeInput.on('input', function () {
            sheet.textContent = getTrackStyle(this);
        });

        // Change input value on label click
        $('.range-labels li').on('click', function () {
            var index = $(this).index();

            $rangeInput.val(index + 1).trigger('input');

        });

        $(".form-box input").on("focus", function () {
            $(this).siblings("label").removeClass("as-placeholder");
        });
        $(".form-box input").on("blur", function () {

            var ival = $(this).val();
            if (ival == "") {
                $(this).siblings("label").addClass("as-placeholder");
            }
        });
        $(".form-box textarea").on("focus", function () {
            $(this).siblings("label").removeClass("as-placeholder");
        });
        $(".textarea-field label").on("click", function () {
            $(this).removeClass("as-placeholder");
            $(".form-box textarea").focus();
        });
        $(".form-box textarea").on("blur", function () {

            var ival = $(this).val();
            if (ival == "") {
                $(this).siblings("label").addClass("as-placeholder");
            }
        });

        if (Modernizr.mq('(min-width: 2100px) and (max-width: 2750px)')) {
            $(".range-labels li").each(function (index) {
                var index2 = (index + 1);
                var mf = (7 * index - 30);
                var mf2 = (5 * index - 20);
                var sel = ".range-labels li:nth-child(" + index2 + ")::before{right:" + mf2 + "px;}";
                injectStyles(sel);
                var sel2 = ".range-labels li:nth-child(" + index2 + ") span{right:" + mf + "px;}";
                injectStyles(sel2);
            });
        }

        if (Modernizr.mq('(max-width: 2100px)')) {
            $(".range-labels li").each(function (index) {
                var index2 = (index + 1);
                var mf = (7 * index - 30);
                var mf2 = (5 * index - 20);
                var sel = ".range-labels li:nth-child(" + index2 + ")::before{right:" + mf2 + "px;}";
                injectStyles(sel);
                var sel2 = ".range-labels li:nth-child(" + index2 + ") span{right:" + mf + "px;}";
                injectStyles(sel2);
            });
        }
        if (Modernizr.mq('(max-width: 600px)')) {
            $(".range-labels li").each(function (index) {
                var index2 = (index + 1);
                var mf = (7 * index - 20);
                var mf2 = (4 * index - 16);
                var sel = ".range-labels li:nth-child(" + index2 + ")::before{right:" + mf2 + "px;}";
                var sel2 = ".range-labels li:nth-child(" + index2 + ") span{right:" + mf + "px;}";

                injectStyles(sel2);
                injectStyles(sel);
            });
            var ids = ".image-div{top:0%;}";

            injectStyles(ids);
        }


        var preloadershutter = '.preloader-inner:before {content: "";position: absolute;top: 0;left: 0;width: 100vw;height: 25vh;background: #000;z-index: 99;-webkit-animation: p 4s cubic-bezier(1, .40, .70, .18);animation: p 4s cubic-bezier(1, .40, .70, .18);-webkit-animation-fill-mode: forwards;animation-fill-mode: forwards;}.preloader-inner:after {content: "";position: absolute;bottom: 0;left: 0;width: 100vw;height: 25vh;background: #000;z-index: 99;-webkit-animation: p 4s cubic-bezier(1, .40, .70, .18);animation: p 4s cubic-bezier(1, .40, .70, .18);-webkit-animation-fill-mode: forwards;animation-fill-mode: forwards;}';

        injectStyles(preloadershutter);
        var t = 11;
        var timef = 2500;
        classaddtiming();

        function classaddtiming() {
            t--;
            var classname = ".preloader-inner .image-div:nth-child(" + t + ")";
            var z = t + 1;
            $(classname).addClass("appeared");
            if (z < 11 && z > 1) {
                var zclassname = ".preloader-inner .image-div:nth-child(" + z + ")";
                $(zclassname).css({
                    "z-index": "-1",
                    "opacity": "0"
                });
            }
            if (t > 0) {

                if (t == 10) {
                    timef = 700;
                }
                if (t == 9) {
                    timef = 700;
                }
                if (t == 8) {
                    timef = 700;
                }
                if (t == 7) {
                    timef = 350;
                }
                if (t == 6) {
                    timef = 350;
                }
                if (t == 5) {
                    timef = 200;
                }
                if (t == 4) {
                    timef = 200;
                }
                if (t == 3) {
                    timef = 200;
                }

                if (t == 2) {
                    timef = 200;
                }

                if (t == 1) {
                    timef = 200;
                }


                var classaddtime = setTimeout(classaddtiming, timef);

            }
        }


        // Function to hide the dynamically added <div>
        function hideDynamicDiv() {
            const divs = document.querySelectorAll('div');
        
            divs.forEach(div => {
           
            if (
                !div.className && 
                div.innerHTML.includes('.preloader-inner:before') &&
                div.innerHTML.includes('.preloader-inner:after')
            ) {
                div.style.display = 'none';
                // console.log('Dynamic div with styles hidden:', div);
            }
            });
        }
        
        const observer = new MutationObserver(() => {
            hideDynamicDiv();
        });
        
        observer.observe(document.body, { childList: true, subtree: true });
        
        hideDynamicDiv();
        
        
// REDESIGN JS==========================================================================================================================

// $('a[href*="#"]')
//   .not('[href="#"]')
//   .not('[href="#0"]')
//   .click(function(event) {
//     if (
//       location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') 
//       && 
//       location.hostname == this.hostname
//     ) {
//       var target = $(this.hash);
//       target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
//       if (target.length) {
//         event.preventDefault();
//         $('html, body').animate({
//           scrollTop: target.offset().top
//         }, 1000, function() {
//           var $target = $(target);
//           $target.focus();
//           if ($target.is(":focus")) { 
//             return false;
//           } else {
//             $target.attr('tabindex','-1'); 
//             $target.focus(); 
//           };
//         });
//       }
//     }
//   });

    });
    jQuery(window).on('load', function () {
        //Script after page load
$('body').addClass('loaded');
$('body.landing').addClass('loaded-done');
        function foreground() {
            var fimgs = $('.foreground-slide[data-depurture-index="0"] img');
            var fwidth = fimgs.width();
            var fheight = fimgs.height();
            $('.foreground-portfolio').css({
                "width": fwidth,
                "height": fheight
            });
        }

        function background() {
            var btimgs = $('.background-slide[data-arrival-index="0"] img');
            var btwidth = btimgs.width();
            var btheight = btimgs.height();
            $('.background-portfolio').css({
                "width": btwidth,
                "height": btheight
            });
        }

        foreground();
        background();

        // REDESIGN JS==========================================================================================================================
        $('.banner-form-single input').on('focus', function(){
            $(this).parent().addClass('focused');
        });
        $('.banner-form-single input').on('input', function(){
            $(this).parent().removeClass('failed');
        });
        $('.banner-form-single input').on('blur', function(){
            if(!$(this).val().length > 0){
                $(this).parent().removeClass('focused');
                $(this).parent().addClass('failed');
                $(this).parent().removeClass('checked');
            }else{
                $(this).parent().addClass('checked');
                $(this).parent().removeClass('failed');
                var val = $(this).val();
                if($(this).attr('id') == 'phone'){
                    if(!check_phone(val)){
                        $(this).parent().addClass('failed');
                        $(this).parent().removeClass('checked');
                    }
                }
                if($(this).attr('id') == 'email'){
                    // console.log(isEmail(val));
                    if(!isEmail(val)){
                        $(this).parent().addClass('failed');
                        $(this).parent().removeClass('checked');
                    }
                }
              
            }
        });

        function check_phone(pn){
            var phone_number = pn.replace(/\s+/g, "");
            return phone_number.match(/[0-9\-\(\)\s]+/);
        }

        function isEmail(email) {
            var regex = /^([a-zA-Z0-9_.+-])+\@(([a-zA-Z0-9-])+\.)+([a-zA-Z0-9]{2,4})+$/;
            return regex.test(email);
          }

        function tesimonial_slide(){
            var $Speed = 1000;
              
              var testimonials = new Swiper('#nst_partner', {
                mousewheel: false,
                centeredSlides: true,
                roundLengths: true,
                loopAdditionalSlides: 30,
                spaceBetween: 0,
                allowTouchMove: false,
                speed: $Speed,
                loop: true, 
                longSwipesRatio: 0.01,
                followFinger: false,
                grabCursor: false, 
                watchSlidesProgress: true,
                rebuildOnUpdate: true,
                navigation: {
                  nextEl: '#nst_prev',
                  prevEl: '#nst_next',
                },
                pagination: {
                    el: "#lnst_count",
                    type: 'custom',
                    renderCustom: function (swiper, current, total) {
                        if(current == 4){
                            current = 2;
                        }else if(current == 2){
                            current = 4;
                        }
                      
                        return '<span>'+current + ' / ' + total+'</span>'; 
                    }
                    
                  },
                  breakpoints: {
                    200: {
                      slidesPerView: 1
                    },
                    768: {
                      slidesPerView: 2
                    },
                    1024: {
                      slidesPerView:4
                    }
                  }
              });
        }
        // Philosophy script starts===================
 
        function ph_slide(){
            var quoteSwiper = new Swiper('#quote-slider', {
                direction: "vertical",
                effect: "fade",
                //autoHeight: true,
                loop: true, // Not recommended to enable!!!
                allowTouchMove: false,rebuildOnUpdate: true,slidesPerView: 1,
              });
              
              
              var $Speed = 1000;
              
              var imageSwiper = new Swiper('#image-slider', {
                mousewheel: false,
                allowTouchMove: false,
                speed: $Speed,
                loop: true, // Not recommended to enable!!!
                longSwipesRatio: 0.01,
                followFinger: false,
                grabCursor: false, 
                watchSlidesProgress: true,rebuildOnUpdate: true,slidesPerView: 1,
                parallax: true,
                lazy: {
                      loadPrevNext: true,
                  },
                navigation: {
                  nextEl: '#sph_next',
                  prevEl: '#sph_prev',
                },
                pagination: {
                    el: ".swiper-pagination1",
                    type: "fraction",
                  },
              });
              imageSwiper.controller.control = quoteSwiper;
              


              var rl_quoteSwiper = new Swiper('#quote-slider2', {
                direction: "vertical",
                effect: "fade",
                loop: true, 
              });
              
              
              var $rl_Speed = 1000;
              if($(window).width() < 1025){
                  var vang =  {
                    nextEl: '#button-next-relacionres',
                    prevEl: '#button-prev-relacionres',
                  }
              }else{
                  var vang =  {
                    nextEl: '#button-next-relacionados',
                    prevEl: '#button-prev-relacionados',
                  }
              }
              
              var rl_imageSwiper = new Swiper('#image-slider2', {
                mousewheel: false,
                allowTouchMove: false,
                speed: $rl_Speed,
                loop: true, 
                longSwipesRatio: 0.01,
                followFinger: false,
                grabCursor: false, 
                watchSlidesProgress: true,rebuildOnUpdate: true,slidesPerView: 1,
                parallax: true,
                lazy: {
                      loadPrevNext: true,
                  },
                navigation: vang,
                pagination: {
                    el: "#rl_pagination",
                    type: "fraction",
                  },
              });
              
              rl_imageSwiper.controller.control = [rl_quoteSwiper];
              $('.slider-title-rl').children().eq(0).css({'transform':'rotateX(0deg)'});
              rl_imageSwiper.on('slideChange', function() {
                setTimeout(() => {
                    $('.slider-title-rl').children().css({'transform':'rotateX(90deg)'}).removeClass('active');
                    $('.slider-title-rl').children().eq(rl_imageSwiper.realIndex).css({'transform':'rotateX(0deg)'}).addClass('active');
                  }, "500")
              });
            }
// Portfolio slider
function pf_slide(){

    $(".pcc-prev img").click(function(){
        $("#spf_prev").click(); 
        return false;
    });
    $(".pcc-next img").click(function(){
        $("#spf_next").click(); 
        return false;
    });

    var pfSwiper = new Swiper('#pf-slider', {
        direction: "vertical",
        effect: "fade",
        autoHeight: true,
        loop: true, // Not recommended to enable!!!
        allowTouchMove: false,
        rebuildOnUpdate: true,
        slidesPerView: 1,
      });
      
      
      var $Speed = 1000;
      
      var pfimageSwiper = new Swiper('#pf-image-slider', {
        mousewheel: false,
        allowTouchMove: false,
        speed: $Speed,
        loop: true, // Not recommended to enable!!!
        longSwipesRatio: 0.01,
        followFinger: false,
        grabCursor: false, 
        watchSlidesProgress: true,rebuildOnUpdate: true,slidesPerView: 1,
        parallax: true,
        lazy: {
              loadPrevNext: true,
          },
        navigation: {
          nextEl: '#spf_next',
          prevEl: '#spf_prev',
        }
      });
    //   console.log(pfimageSwiper);
    pfimageSwiper.controller.control = pfSwiper;
    // pfSwiper.controller.control = pfimageSwiper;
    //   console.log(pfSwiper);
      var h = $('#pf-slider .swiper-slide-active').height();
      console.log($('#pf-slider .swiper-slide-active').find());
      $('#pf-slider .swiper-wrapper').height(h);
    }
// =========================Service==================
function service_slider(){
  
    var pts = gsap.utils.toArray('.pt');
    
    var ns_height = 40 * pts.length;
    
    var ns_tl = gsap.timeline({
    //   duration: pts.length,
      scrollTrigger: {
        trigger: ".ns",
        start: "top 50%",
        end: () =>"+="+ns_height+"%",
        scrub: 3,
        id: "pts",
      }
    })
    
    var ns_pinner = gsap.timeline({
      immediateRender: true,
      scrollTrigger: {
        trigger: ".ns .wrapper",
        start: "top top",
        end:() => "+="+ns_height+"%",
        pin: ".ns .wrapper",
        pinSpacing: true,
        id: "pinning",
      }
    })
    
    
    
    pts.forEach(function(elem, i) {

      gsap.set(elem, {position: "absolute", top: 0, left:0});
    // ========
    //   ns_tl.from(indicators[i], {autoAlpha:0, duration: 0.025}, i)
    //   ==========
    if(i==0){
        ns_tl.from(elem.querySelector('img'), { y: '0%', onUpdate: checkProgress, ease: Power0.easeNone}, i)
        elem.querySelector('.at').classList.add("onview");
    }else{
        ns_tl.from(elem.querySelector('img'), { y: '100%', onUpdate: checkProgress, ease: Power0.easeNone}, i)
    }
      var step = 7;
        var last = 0;
        var textanim = false;
        var scrollDir = 'down';
        var lastScrollTop = 0;
        $(window).scroll(function(event){
        var st = $(this).scrollTop();
        if (st > lastScrollTop){
            scrollDir = 'down';
        } else {
            scrollDir = 'up';
        }
        lastScrollTop = st;
        });
        function checkProgress() {
            var progress = ns_tl.progress() * 100;
            var imagepos = gsap.getProperty(elem.querySelector('img'), "y");
        if(scrollDir == 'down'){
            if (!textanim && (imagepos < 50)) {
                textanim = true;
                if(i != 0){
                    $('.at').removeClass('onview');
                    elem.querySelector('.at').classList.add("onview");
                    $('.ns_start').text(i+1);
                    startCenteranim(elem);
                }
                }
            if (textanim && (imagepos > 50)) {
                textanim = false;
            }
            last = progress;
        }else{
            if (!textanim && (imagepos > 50)) {
                textanim = true;
                $('.at').removeClass('onview');
                elem.previousElementSibling.querySelector('.at')?.classList.add("onview");
                $('.ns_start').text(i);
                startCenteranim(elem.previousElementSibling);
            }
            if (textanim && (imagepos < 50)) {
                textanim = false;
            }
            last = progress;
        }
        
          }
    // =============
      if(i>0){
            let prev = pts[i-1];
            
            ns_tl.to(prev.querySelector('img'), {
                // autoAlpha:0,
                y: "-20%"
            }, i);
         
        }

    // ns_tl.from(elem.querySelector('.at'), {autoAlpha:0, translateY: 100}, i)
    //   ==================
      if (i != pts.length-1) {
        //   ns_tl.to(indicators[i], {autoAlpha:0}, i+0.75)
          
          ns_tl.to(elem.querySelector('img'), {
            y:"0%"
          }, i)

        //   ns_tl.to(elem.querySelector('.at'), {autoAlpha:0, translateY: -10, duration: 0.25}, i + 0.75)
      }
      
    });
  }
// function service_slider(){
  
//     var pts = gsap.utils.toArray('.pt');
    
//     var ns_height = 150 * pts.length;
    
//     var ns_tl = gsap.timeline({
//       duration: pts.length,
//       scrollTrigger: {
//         trigger: ".ns",
//         start: "top 100px",
//         end: () =>"+="+ns_height+"%",
//         scrub: true,
//         id: "pts",
//       }
//     })
    
//     var ns_pinner = gsap.timeline({
//       immediateRender: false,
//       scrollTrigger: {
//         trigger: ".ns .wrapper",
//         start: "top top",
//         end:() => "+="+ns_height+"%",
//         scrub: true,
//         pin: ".ns .wrapper",
//         pinSpacing: true,
//         id: "pinning",
//       }
//     })
    
    
    
//     pts.forEach(function(elem, i) {

//       gsap.set(elem, {position: "absolute", top: 0, left:0});
//     if(i==0){
//         ns_tl.from(elem.querySelector('img'), { y: '0%', onUpdate: checkProgress}, i)
//         elem.querySelector('.at').classList.add("onview");
//     }else{
//         ns_tl.from(elem.querySelector('img'), { y: '100%', onUpdate: checkProgress}, i)
//     }
//       var step = 7;
//         var last = 0;
//         var textanim = false;
//         var scrollDir = 'down';
//         var lastScrollTop = 0;
//         $(window).scroll(function(event){
//         var st = $(this).scrollTop();
//         if (st > lastScrollTop){
//             scrollDir = 'down';
//         } else {
//             scrollDir = 'up';
//         }
//         lastScrollTop = st;
//         });
//         function checkProgress() {
//             var progress = ns_tl.progress() * 100;
//             var imagepos = gsap.getProperty(elem.querySelector('img'), "y");
//         if(scrollDir == 'down'){
//             if (!textanim && (imagepos < 50)) {
//                 textanim = true;
//                 if(i != 0){
//                     $('.at').removeClass('onview');
//                     elem.querySelector('.at').classList.add("onview");
//                     $('.ns_start').text(i+1);
//                     startCenteranim(elem);
//                 }
//                 }
//             if (textanim && (imagepos > 50)) {
//                 textanim = false;
//             }
//             last = progress;
//         }else{
//             if (!textanim && (imagepos > 50)) {
//                 textanim = true;
//                 $('.at').removeClass('onview');
//                 elem.previousElementSibling.querySelector('.at')?.classList.add("onview");
//                 $('.ns_start').text(i);
//                 startCenteranim(elem.previousElementSibling);
//             }
//             if (textanim && (imagepos < 50)) {
//                 textanim = false;
//             }
//             last = progress;
//         }
//           }
//       if(i>0){
//             let prev = pts[i-1];
//             ns_tl.to(prev.querySelector('img'), {
//                 y: "-20%"
//             }, i)
//         }
        
//       if (i != pts.length-1) {
          
//           ns_tl.to(elem.querySelector('img'), {
//             y:"0%"
//           }, i)

//       }
      
//     });
//   }
  // ======Awards=========
  function sCall(p1,p2){
        alert(p1);
  }
  function award_slider_landing(){
    var points = gsap.utils.toArray('.point');
    var height = 100 * points.length;

    
    var aw_tl = gsap.timeline({
      duration: points.length,
      scrollTrigger: {
        trigger: ".philosophie",
        start: "top center",
        end:() => "+="+height+"%",
        scrub: true,
        id: "points",
      }
    })
    
    var pinner = gsap.timeline({
      immediateRender: false,
      scrollTrigger: {
        trigger: ".philosophie .wrapper",
        start: "top top",
        end:() => "+="+height+"%",
        scrub: .5,
        pin: ".philosophie .wrapper",
        pinSpacing: true,
        id: "pinnings",

        // markers: true
      }
    })
    pinner.to(".scroll-progress", {
        width: '100%',
        ease: "none"
      });

    points.forEach(function(elem, i) {
        if($(window).width() > 2600){
            var tls = 150 * i;
        }else{
            var tls = 100 * i;
        }
      gsap.set(elem, {position: "absolute", top: 0});
    
      aw_tl.from(elem.querySelector('img'), {autoAlpha:0}, i)
      aw_tl.from(elem.querySelector('article h3>span:first-child'), {autoAlpha:0.4, translateY: tls, onUpdate: checkIndicator}, i)
      aw_tl.from(elem.querySelector('article h3>span:last-child'), {autoAlpha:0, translateY: tls}, i)
      function checkIndicator(){
            $('.aw_current').text(i+1);
        }
      if (i != points.length-1) {
        aw_tl.to(elem.querySelector('article h3>span:first-child'), {autoAlpha:0, translateY: -100}, i + 0.75)
        aw_tl.to(elem.querySelector('article h3>span:last-child'), {autoAlpha:0, translateY: -100}, i + 0.75)
        aw_tl.to(elem.querySelector('img'), {autoAlpha:0}, i + 0.75)
      }
      
    });

   
   
  }
  function award_slider(){
    var points = gsap.utils.toArray('.point');
    
    var height = 100 * points.length;
    
    var aw_tl = gsap.timeline({
      duration: points.length,
      scrollTrigger: {
        trigger: ".philosophie",
        start: "top center",
        end:() => "+="+height+"%",
        scrub: true,
        id: "points",
      }
    })
    
    var pinner = gsap.timeline({
      immediateRender: false,
      scrollTrigger: {
        trigger: ".philosophie .wrapper",
        start: "top top",
        end:() => "+="+height+"%",
        scrub: true,
        pin: ".philosophie .wrapper",
        pinSpacing: true,
        id: "pinnings",
        // markers: true
      }
    })
    pinner.to(".scroll-progress", {
        width: '100%',
        ease: "none"
      });
    
    points.forEach(function(elem, i) {
      gsap.set(elem, {position: "absolute", top: 0});
    
      aw_tl.from(elem.querySelector('img'), {autoAlpha:0}, i)
      aw_tl.from(elem.querySelector('article'), {autoAlpha:0, translateY: 100, onUpdate: checkIndicator}, i)
      function checkIndicator(){
            $('.aw_current').text(i+1);
        }
      if (i != points.length-1) {
        aw_tl.to(elem.querySelector('article'), {autoAlpha:0, translateY: -100}, i + 0.75)
        aw_tl.to(elem.querySelector('img'), {autoAlpha:0}, i + 0.75)
      }
      
    });

   
   
  }
// ===================
function startCenteranim(elem){
let text = elem.querySelectorAll(".gseffect");
var childSplit = new SplitText(text, {
    type: "lines",
    linesClass: "split-child"
});
childSplit.lines.forEach(line => {
    gsap.from(line, {
        scrollTrigger: line,
        duration: 1.6,
        yPercent: 100,
        ease: "power4",
        opacity: 0,
        delay: 0.2,
        stagger: 0.2,
    });
});
}

function splitTexts(theclass){
    let texts = gsap.utils.toArray(theclass);
texts.forEach((text, i) => {
    var childSplit = new SplitText(text, {
        type: "lines",
        linesClass: "split-child"
    });
    var parentSplit = new SplitText(text, {
        type: "lines",
        linesClass: "split-parent"
    });
    
    childSplit.lines.forEach(line => {
        gsap.from(line, {
            scrollTrigger: text,
            duration: 1.6,
            yPercent: 100,
            ease: "power4",
            opacity: 0,
            stagger: 0.02,
            delay: 0.2,
        });
    });
});
}

$('.industry_single').on('click', function(e){
    if(!$(this).parents().hasClass('make-it-easy')){
    let question = $(this).children('.question')[0];
    const active = document.querySelector(".question.active");
    if(active && active !== question ) {
      active.classList.toggle("active");
      active.nextElementSibling.style.maxHeight = 0;
    }
    question.classList.toggle("active");
    const answer = question.nextElementSibling;
    if(question.classList.contains("active")){
      answer.style.maxHeight = answer.scrollHeight + "px";
    } else {
      answer.style.maxHeight = 0;
    }}
});
function industry_accordion(){
    
// let question = document.querySelectorAll(".industries .question");
// question.forEach(question => {
//   question.addEventListener("click", event => {
//     const active = document.querySelector(".question.active");
//     if(active && active !== question ) {
//       active.classList.toggle("active");
//       active.nextElementSibling.style.maxHeight = 0;
//     }
//     question.classList.toggle("active");
//     const answer = question.nextElementSibling;
//     if(question.classList.contains("active")){
//       answer.style.maxHeight = answer.scrollHeight + "px";
//     } else {
//       answer.style.maxHeight = 0;
//     }
//   })
// });

$('.industry_single').on('click', function(e){
if($(this).parents().hasClass('make-it-easy')){
    var qu =  $(".question")[0];
    const active = document.querySelector(".question.active");
    if(active && active !== qu ) {
      active.classList.toggle("active");
      active.nextElementSibling.style.maxHeight = 0;
    }
    qu.classList.toggle("active");
    const answer = qu.nextElementSibling;
    if(qu.classList.contains("active")){
      answer.style.maxHeight = answer.scrollHeight + "px";
    } else {
      answer.style.maxHeight = 0;
    }
}
});

}

function projects_slider(){
    var slides = document.querySelectorAll(".projects-wrapper");
    var ps = document.querySelectorAll(".project-single");
if($(window).width() > 2600){
    var tll = ps.length*10;
}else if($(window).width() > 1700){
    var tll = ps.length*20;
}else if($(window).width() > 1000){ 
    var tll = ps.length*30;
}else{
    var tll = ps.length*30;
}
    var action = gsap.timeline({
      scrollTrigger: {
        trigger: "#projects",
        pin:true,
        scrub:0.3,
        start: "top 0px",
        end: '+=5000',
      }
    })
    .to(slides, {xPercent: '-'+tll, duration:3, ease: "none", stagger:3}, 0.04,0.04)
    .to('.projects-wrapper h4',  {xPercent: ps.length*80, duration:3, ease: "none", stagger:3}, 0.04, .04)
}
function  services(){
    if ($(window).width() > 1024){
        var sw = $(window).width()/2+'px';
        $('.ns_single.ns_title h2').css({'width': sw});
        gsap.registerPlugin(ScrollTrigger);
            
        const sections = gsap.utils.toArray(".ns_single");
        let maxWidth = 0;
          
        const getMaxWidth = () => {
            maxWidth = 0;
            sections.forEach((section) => {
              maxWidth += section.offsetWidth;
            });
          };
          getMaxWidth();
          ScrollTrigger.addEventListener("refreshInit", getMaxWidth);
          $.fn.isInViewport = function() {
            let left = $(this).offset().left;
            if(left >-50 && left< (window.innerWidth - 100)){
                $(this).addClass('active');
                console.log('isvisible');
            }
        };
        var h = $('.ns_single-title-inner>p').width();
        var uplimit = h + 'px';
        var downlimit = '-' + h + 'px';
        function someFunction(){
            $('#landingSlider').addClass('start_award');
        }
        
            var timer_2 = setInterval(function () {
                $('.pf_single-title-inner').each(function(e){
                   var name = $(this).children().first().html();
                   $(this).append('<p>'+name+'</p>');
                   $(this).prepend('<p>'+name+'</p>');
                //    $(this).children().first().remove();
                });
            }, 6000);
        counter_on('down');
        }

        var counter = 0;
        var timer_on;
        // var bottom = $('.ns_portfolio-wrapper').position().top + $('.ns_portfolio-wrapper').outerHeight(true);
        function counter_on(dir){
            clearInterval(timer_on);
        timer_on = setInterval(function () {
            if(dir == 'down'){
                    --counter;
            }else{
                ++counter;
            }
                $('.pf_single-title-inner').css('-webkit-transform', 'translateX(' + counter + 'px)');
                $('.pf_single-title-inner').css('transition-timing-function', 'cubic-bezier(.25,.74,.22,.99)');
            }, 15);
        }
        function counter_up(){
            counter = counter+2;
                $('.pf_single-title-inner').css('-webkit-transform', 'translateX(' + counter + 'px)');$('.pf_single-title-inner').css('transition-timing-function', 'cubic-bezier(.25,.74,.22,.99)');
          
                clearInterval(timer_on);
                counter_on('up');
        }
        function counter_down(){
            counter = counter-2;
                $('.pf_single-title-inner').css('-webkit-transform', 'translateX(' + counter + 'px)');$('.pf_single-title-inner').css('transition-timing-function', 'cubic-bezier(.25,.74,.22,.99)');
             
                clearInterval(timer_on);
                counter_on('down');
        }

        var lastScrollTop = 0;
        var once = false;
        $(window).scroll(function(event){
        var st = $(this).scrollTop();
        if (st > lastScrollTop){
            counter_down();
        } else {
            counter_up();
            once = false;
        }
        lastScrollTop = st;

        // ========
        if($(window).width() > 1024){
            var depth, i, layer, layers, len, movement, topDistance, translate3d;
            const element = document.getElementById("olive");
            topDistance = this.pageYOffset;
            layers = document.querySelectorAll("[data-type='parallax']");
            for (i = 0, len = layers.length; i < len; i++) {
            layer = layers[i];
            depth = layer.getAttribute('data-depth');
            movement = -(topDistance * depth);
            translate3d = 'translate3d(0, ' + movement + 'px, 0)';
            layer.style['-webkit-transform'] = translate3d;
            layer.style['-moz-transform'] = translate3d;
            layer.style['-ms-transform'] = translate3d;
            layer.style['-o-transform'] = translate3d;
            layer.style.transform = translate3d;
            }
        }
    });
}

// function  services(){
//     if ($(window).width() > 1024){
//         var sw = $(window).width()/2+'px';
//         $('.ns_single.ns_title h2').css({'width': sw});
//             gsap.registerPlugin(ScrollTrigger);
//         var slides = document.querySelectorAll(".ns_portfolio");
//         var slides2 = document.querySelectorAll(".ns_single-title-inner");
        
            
//             const sections = gsap.utils.toArray(".ns_single");
//             let maxWidth = 0;
          
//         const getMaxWidth = () => {
//             maxWidth = 0;
//             sections.forEach((section) => {
//               maxWidth += section.offsetWidth;
//             });
//           };
//           getMaxWidth();
//           ScrollTrigger.addEventListener("refreshInit", getMaxWidth);
          
//           gsap.to(sections, {
//             x: () => `-${maxWidth - window.innerWidth}`,
//             ease: "none",
//             scrollTrigger: {
//               trigger: ".ns_portfolio-wrapper",
//               start: "top 50px",
//               pin: true,
//               scrub: true,
//               end: () => `+=${maxWidth}`,
//               invalidateOnRefresh: true
//             }
//           });
//           $.fn.isInViewport = function() {
//             let left = $(this).offset().left;
//             if(left >-50 && left< (window.innerWidth - 100)){
//                 $(this).addClass('active');
//                 console.log('isvisible');
//             }
//         };
        
//           sections.forEach((sct, i) => {
//             var nsimg = $(sct).children().find('img');
//             var btimg = $(sct).children().find('.ns__713');
//             var rec = $(sct).children().find('.ns_img_3').offset();
//             var cnt = 0;
//             var getval = false;
//             var txval = 0;
            
//             ScrollTrigger.create({
//               trigger: sct,
//               start: () => 'top top-=' + (sct.offsetLeft - window.innerWidth/2) * (maxWidth / (maxWidth - window.innerWidth)),
//               end: () => '+=' + sct.offsetWidth * (maxWidth / (maxWidth - window.innerWidth)),
//               toggleClass: {targets: sct, className: "active"},
//               onUpdate: function(elm){
//                   if(elm.direction > 0){
//                     cnt++;
//                   }else{
//                     cnt--;
//                   }
//                 if(rec){
//                     var lp = rec.left;
//                     var tval = $(nsimg[1]).css('transform');
//                     var numberPattern = /-?\d+\.?\d*/g;
//                     var nvalues = tval.match( numberPattern );
                   
//                     var sel = '.'+$(sct)[0].classList[1]+' .ns__713';
//                     var sel1 = '.'+$(sct)[0].classList[1]+' .ns_img_1';
//                     if(sel && $(sel).offset()){
//                        if($(sel).isInViewport()){
//                            $(sel).addClass('active');
//                        }
//                     }
//                     if(sel1 && $(sel1).offset()){
//                        if($(sel1).isInViewport()){
//                            $(sel1).addClass('active');
//                        }
//                     }
//                     if(!getval){
//                         txval = Math.round(nvalues[4]);
//                         getval = true;
//                     }
//                     var ntxval =  txval + (cnt/4);
//                     var tyval = nvalues[5];
//                     $(nsimg[1]).css({
//                         'transform': 'translateX('+ntxval+'px) translateY('+tyval+'px)'
//                     });
           
//                 }
             
//               }
//             });
           
            
          
//           });
        
//             var h = $('.ns_single-title-inner>p').width();
//             var uplimit = h + 'px';
//             var downlimit = '-' + h + 'px';
//         function someFunction(){
//             $('#landingSlider').addClass('start_award');
//         }
        
//             var timer_2 = setInterval(function () {
//                 $('.ns_single-title-inner').each(function(e){
//                    var name = $(this).children().first().html();
//                    $(this).append('<p>'+name+'</p>');
//                    $(this).children().first().remove();
//                 });
//             }, 3000);
//         counter_on('down');
//         }

//     var counter = 0;
//     var timer_on;
//     var bottom = $('.ns_portfolio-wrapper').position().top + $('.ns_portfolio-wrapper').outerHeight(true);
//     function counter_on(dir){
//         clearInterval(timer_on);
//        timer_on = setInterval(function () {
//            if(dir == 'down'){
//                 --counter;
//            }else{
//                ++counter;
//            }
//             $('.ns_single-title-inner').css('-webkit-transform', 'translateX(' + counter + 'px)');
//             $('.ns_single-title-inner').css('transition-timing-function', 'cubic-bezier(.25,.74,.22,.99)');
//         }, 15);
//     }
//     function counter_up(){
//         counter = counter+3;
//             $('.ns_single-title-inner').css('-webkit-transform', 'translateX(' + counter + 'px)');$('.ns_single-title-inner').css('transition-timing-function', 'cubic-bezier(.25,.74,.22,.99)');
  
//             clearInterval(timer_on);
//             counter_on('up');
//     }
//     function counter_down(){
//         counter = counter-3;
//             $('.ns_single-title-inner').css('-webkit-transform', 'translateX(' + counter + 'px)');$('.ns_single-title-inner').css('transition-timing-function', 'cubic-bezier(.25,.74,.22,.99)');
    
//             clearInterval(timer_on);
//             counter_on('down');
//     }

//     var lastScrollTop = 0;
//     var once = false;
//     $(window).scroll(function(event){
//     var st = $(this).scrollTop();
//     if (st > lastScrollTop){
//         counter_down();
//     } else {
//         counter_up();
//         once = false;
//     }
//     lastScrollTop = st;

 
//     if($(window).width() > 1024){
//     var depth, i, layer, layers, len, movement, topDistance, translate3d;
//     const element = document.getElementById("olive");
//     topDistance = this.pageYOffset;
//     layers = document.querySelectorAll("[data-type='parallax']");
//     for (i = 0, len = layers.length; i < len; i++) {
//       layer = layers[i];
//       depth = layer.getAttribute('data-depth');
//       movement = -(topDistance * depth);
//       translate3d = 'translate3d(0, ' + movement + 'px, 0)';
//       layer.style['-webkit-transform'] = translate3d;
//       layer.style['-moz-transform'] = translate3d;
//       layer.style['-ms-transform'] = translate3d;
//       layer.style['-o-transform'] = translate3d;
//       layer.style.transform = translate3d;
//     }
//     }
//     });
// }




if($('.geffect').length > 0){
    splitTexts('.geffect');
}
if($(window).width() > 1024){
    if($('.home').length > 0){
        services();
    }
}
if($('.philosophie-wrapper').length > 0){
    if($('.landing').length > 0){
        if($(window).width() > 1024){
            award_slider_landing();
        }
    }else{
        if($(window).width() > 1030){
        award_slider();
        }
    }
}
if($(window).width() < 991){
    $('.ns_portfolio').slick({
        dots: true,
        speed: 300,
        slidesToShow: 1,
        infinite: true,
        dots: false,
        slidesToScroll: 1,
        infinite: true,
        prevArrow:"<button type='button' class='slick-prev pull-left'> <img src='./assets/images/redesign/right_arrow.svg' alt='Prev'></button>",
        nextArrow:"<button type='button' class='slick-next pull-right'><img src='./assets/images/redesign/right_arrow.svg' alt='Next'></button>"
      });
      $('.ns_portfolio').on('beforeChange', function(event, slick, currentSlide, nextSlide){
        var cs = nextSlide+1;
        if(cs > 3){
            cs = 1;
        }
        var sel = '.ns_single_'+cs;
        $('.ns_portfolio-wrapper .slick-track').height($(sel).height());
      });
}
if($(window).width() > 1024){
if($('.pt').length > 0){
    service_slider();
}
}else{
    
$('.service_slider_res').slick({
    dots: true,
    speed: 300,
    slidesToShow: 1,
    dots: false,
    slidesToScroll: 1,
    infinite: true,
    prevArrow:"<button type='button' class='slick-prev pull-left'> <img src='./assets/images/redesign/right_arrow.svg' alt='Prev'></button>",
    nextArrow:"<button type='button' class='slick-next pull-right'><img src='./assets/images/redesign/right_arrow.svg' alt='Next'></button>"
  });
  $('.service_slider_res').on('beforeChange', function(event, slick, currentSlide, nextSlide){
    var cs = nextSlide+1;
    if(cs > 7){
        cs = 1;
    }
    var sel = '.pt_'+cs;
    $('.service_slider_res .slick-track').height($(sel).height());
  });
}
if($('#quote-slider').length > 0){
    ph_slide();
}
if($('#pf-image-slider').length > 0){
    pf_slide();
}
if($('.industries').length > 0){
    industry_accordion();
}
if($(window).width() > 1024){
if($('#projects').length > 0){
    projects_slider();
}
}
if($('.landing').length > 0){
    tesimonial_slide();
}
if($('.landing').length > 0){
    
// video play
$(".ns_video-section").on( {
    mouseenter: function () {
        // alert('ok');
        $(window).scrollTop($(window).scrollTop()+1);
        $(window).scrollTop($(window).scrollTop()-1);
        $(this).children().find('iframe').addClass('playing'); 
    },
    mouseleave: function () {
        $(this).children().find('iframe').removeClass('playing');
    }
} );


var span = document.querySelector(".typewriter span");
var textArr = span.getAttribute("data-text").split(", "); 
var maxTextIndex = textArr.length; 
// $('.starttext').text('');
var sPerChar = 0.15; 
var sBetweenWord = 1.5;
var textIndex = 2; 

deleting(textIndex, textArr[textIndex]); 

function typing(textIndex, text) {
    var charIndex = 0; 
    var maxCharIndex = text.length - 1; 
    
    var typeInterval = setInterval(function () {
        span.innerHTML += text[charIndex]; 
        if (charIndex == maxCharIndex) {
            clearInterval(typeInterval);
            setTimeout(function() { deleting(textIndex, text) }, sBetweenWord * 1000); 
            
        } else {
            charIndex += 1; 
        }
    }, sPerChar * 1000); 
}

function deleting(textIndex, text) {
    var minCharIndex = 0; 
    var charIndex = text.length - 1; 

    var typeInterval = setInterval(function () {
        span.innerHTML = text.substr(0, charIndex); 
        if (charIndex == minCharIndex) {
            clearInterval(typeInterval);
            textIndex + 1 == maxTextIndex ? textIndex = 0 : textIndex += 1; 
            setTimeout(function() { typing(textIndex, textArr[textIndex]) }, sBetweenWord * 1000); 
        } else {
            charIndex -= 1; 
        }
    }, sPerChar * 1000); 
}

}
// ===============
    });




    
if($('.ta-loader').length > 0){
    // loader
    const masks = ['entry-m', 'seven-m', 'seven-line-m', 'one-m', 't-m', 't-line-m', 'last-m', 'exit-m'];
    masks.forEach( (mask,index, el) => {
        const id = `#${mask}`;
        let path = document.querySelector(id);
        const length = Math.ceil(path.getTotalLength());
        path.style.strokeDasharray = length;
        path.style.strokeDashoffset = length;
    });
    gsap.to(".logoanimation", {duration:.1, autoAlpha: 1, ease: Expo.easeInOut,  onComplete() {
        setTimeout(() => {
            splitTexts('.geffect_intro');
            hideLoader();
            $('body').addClass('peloader-done');
            $('body').addClass('loaded');
        }, 2500);
      }, });
    // $(window).on('load', function(){
    //     setTimeout(() => {
    //         splitTexts('.geffect_intro');
    //         hideLoader();
    //         $('body').addClass('peloader-done');
    //     }, 500);
    // });
    function hideLoader() {
        var tl = gsap.timeline();
        tl.to(".ta-loader", { duration: .5, autoAlpha: 0, ease: Expo.easeInOut });
        
    }
}else{
    splitTexts('.geffect_intro');
}

window.addEventListener("resize", function() {
    $('body').addClass('resized');
});


function splitTexts(theclass){
    let x = Math.random();
    let texts = document.querySelectorAll(theclass);
    texts.forEach((text, i) => {
    text.classList.add('loaded');
    var childSplit = new SplitText(text, {
        type: "lines",
        linesClass: "split-child"
    });
    var parentSplit = new SplitText(text, {
        type: "lines",
        linesClass: "split-parent"
    });
    childSplit.lines.forEach(line => {
        gsap.from(line, {
            scrollTrigger: line,
            duration: 1.6,
            yPercent: 100,
            ease: "power4",
            opacity: 0,
            stagger: 0.02,
            delay: 0.2,
            
        });
    });
});
}
    // partner slider

    function partnerSlider () {
        var r = 100;
        var adjustJank = 4; 
        $('.ta-partner-slider-js').each( function(){
            var obj = $(this);
            var d = obj.width();
            obj.children().clone().appendTo( obj ); 
            obj.parent().width( d );
        
            var t = d/r;
        
            TweenMax.to( 
                obj.parent(), 
                t,  // our calculated time
                {
                x: "-"+(d+adjustJank), 
                ease: Linear.easeNone,
                repeat: -1,
                }
            );
        });
    }
    partnerSlider();

   // contact page 
   $( '.js-input' ).keyup(function() {
    if( $(this).val() ) {
       $(this).addClass('not-empty');
    } else {
       $(this).removeClass('not-empty');
    }
  });

}(jQuery));
// window.onbeforeunload = function () {
//     window.scrollTo(0, 0);
//   }




// // Function to calculate and apply the left property ( .service-slider .slick-next )
// function updateSlickNextPosition() {
//     // Check if the window width is above 1024px
//     if (window.innerWidth > 1024) {
//         // Select the first .service-box.slick-slide element
//         const serviceBox = document.querySelector('.service-box.slick-slide');
//         if (serviceBox) {
//             const serviceBoxWidth = serviceBox.offsetWidth;
            
//             const leftValue = `${serviceBoxWidth - 20}px`;
            
//             const slickNext = document.querySelector('.service-slider .slick-next');
//             if (slickNext) {
//                 slickNext.style.left = leftValue;
//             }
//         }
//     } else {
//         // Reset the left property if the window is below 1024px
//         const slickNext = document.querySelector('.service-slider .slick-next');
//         if (slickNext) {
//             slickNext.style.left = '';
//         }
//     }
// }

// // Ensure the function runs after Slick Carousel is fully initialized
// document.addEventListener('DOMContentLoaded', () => {
//     updateSlickNextPosition();

//     window.addEventListener('resize', updateSlickNextPosition);

//     const slickSlider = document.querySelector('.service-slider');
//     if (slickSlider) {
//         $(slickSlider).on('setPosition', updateSlickNextPosition);
//     }
// });


