$(document).ready(function(){

    <!--connecting animations-->
    // new WOW().init();

<!-- magnific-popup -->
    $('.popup-content').magnificPopup({
            type: 'inline'
        });
    <!-- mask-telephone -->
    jQuery(function($){
        $("#phone").mask("+38 (999) 999-99-99");
        $(".phone").mask("+38 (999) 999-99-99");
    });


<!-- menu tab bootstrap-->
    $(".nav-tabs a").click(function(){
        $(this).tab('show');
    });

// add file for form
    $(".file-upload input[type=file]").change(function(){
        var filename = $(this).val().replace(/.*\\/, "");
        $("#filename").val(filename);
    });


// маска для номера телефона
//     $(function() {
//         function maskPhone() {
//             var country = $('#country option:selected').val();
//             switch (country) {
//                 case "ru":
//                     $("#phone").mask("+7(999) 999-99-99");
//                     break;
//                 case "ua":
//                     $("#phone").mask("+380(999) 999-99-99");
//                     break;
//                 case "by":
//                     $("#phone").mask("+375(999) 999-99-99");
//                     break;
//             }
//         }
//         maskPhone();
//         $('#country').change(function() {
//             maskPhone();
//         });
//     });

    <!-- OWL carousel -->
    $('.owl-carousel').owlCarousel({
        // dots: true,
        loop: true,
        margin: 10,
        nav: true,
        autoplay : true,
        navText : ['<svg class="icon"><use xlink:href="img/svg/svg.svg#arrow"></use></svg>', '<svg class="icon"><use xlink:href="img/svg/svg.svg#arrow"></use></svg>'],
        responsive: {
            0: {
                items: 1
            },
            567: {
                items: 1
            },
            768: {
                items: 1
            },
            1000: {
                items: 2
            },
            1920: {
                items: 2
            }
        }
    });


    // carousel on terminal pages
    // var terminalSlider = $(".mt6-terminal-slider");
    // if (terminalSlider.length > 0) {
    //     terminalSlider.carouFredSel({
    //         pagination: ".mt6-terminal-slider-pagination",
    //         scroll: {
    //             duration: 1000,
    //             pauseOnHover: true,
    //             fx: "crossfade"
    //         },
    //         align: "center"
    //     });
    // }

// закрытие document.ready
});






// Select2
$(document).ready(function() {
    $('.js-example-basic-single').select2();

    // для работы select2 в mfp
$.magnificPopup.instance._onFocusIn = function(e) {
    // Do nothing if target element is select2 input
    if( $(e.target).hasClass('select2-search__field') ) {
        return true;
    }
    // Else call parent method
    $.magnificPopup.proto._onFocusIn.call(this,e);
};

});



// дл плавной прокруттки страницы по якорю

// let $page = $('html, body');
// $('a[href*="#"]').click(function() {
//     $page.animate({
//         scrollTop: $($.attr(this, 'href')).offset().top
//     }, 1000);
//     return false;
// });

// ===============Validation fields on VueValidate=========================================================
var config = {
    errorBagName: 'errors', // change if property conflicts
    fieldsBagName: 'fields',
    delay: 0,
    locale: 'en',
    dictionary: null,
    strict: true,
    classes: false,
    classNames: {
        touched: 'touched', // the control has been blurred
        untouched: 'untouched', // the control hasn't been blurred
        valid: 'valid', // model is valid
        invalid: 'invalid', // model is invalid
        pristine: 'pristine', // control has not been interacted with
        dirty: 'dirty', // control has been interacted with
    },
    events: 'input|blur',
    inject: true,
    validity: false,
    aria: true,
    i18n: null, // the vue-i18n plugin instance,
    i18nRootKey: 'validations' // the nested key under which the validation messsages will be located
};

Vue.use(VeeValidate, config);

var app = new Vue({
    el: '#wrapper'
});




