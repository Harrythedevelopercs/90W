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
            console.log(target);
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
            console.log(sel);
            injectStyles(sel);
            var sel2 = ".range-labels li:nth-child(" + index2 + ") span{right:" + mf + "px;}";
            console.log(sel2);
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

        // if (Modernizr.mq('(min-width: 2100px) and (max-width: 2750px)')) {
        //     $(".range-labels li").each(function (index) {
        //         var index2 = (index + 1);
        //         var mf = (7 * index - 30);
        //         var mf2 = (5 * index - 20);
        //         var sel = ".range-labels li:nth-child(" + index2 + ")::before{right:" + mf2 + "px;}";
        //         console.log(sel);
        //         injectStyles(sel);
        //         var sel2 = ".range-labels li:nth-child(" + index2 + ") span{right:" + mf + "px;}";
        //         console.log(sel2);
        //         injectStyles(sel2);
        //     });
        // }

        // if (Modernizr.mq('(max-width: 2100px)')) {
        //     $(".range-labels li").each(function (index) {
        //         var index2 = (index + 1);
        //         var mf = (7 * index - 30);
        //         var mf2 = (5 * index - 20);
        //         var sel = ".range-labels li:nth-child(" + index2 + ")::before{right:" + mf2 + "px;}";
        //         console.log(sel);
        //         injectStyles(sel);
        //         var sel2 = ".range-labels li:nth-child(" + index2 + ") span{right:" + mf + "px;}";
        //         console.log(sel2);
        //         injectStyles(sel2);
        //     });
        // }
        // if (Modernizr.mq('(max-width: 600px)')) {
        //     $(".range-labels li").each(function (index) {
        //         var index2 = (index + 1);
        //         var mf = (7 * index - 20);
        //         var mf2 = (4 * index - 16);
        //         var sel = ".range-labels li:nth-child(" + index2 + ")::before{right:" + mf2 + "px;}";
        //         var sel2 = ".range-labels li:nth-child(" + index2 + ") span{right:" + mf + "px;}";

        //         injectStyles(sel2);
        //         injectStyles(sel);
        //     });
        //     var ids = ".image-div{top:0%;}";

        //     injectStyles(ids);
        // }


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
                console.log('Dynamic div with styles hidden:', div);
            }
            });
        }
        
        const observer = new MutationObserver(() => {
            hideDynamicDiv();
        });
        
        observer.observe(document.body, { childList: true, subtree: true });
        
        hideDynamicDiv();




    });
    jQuery(window).on('load', function () {
        //Script after page load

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
    });
}(jQuery));