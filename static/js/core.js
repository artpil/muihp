$(document).ready(function () {

  var lastScrollTop = 0;
  var header = $('.header');

  $(window).scroll(function () {
    var scrollTop = $(this).scrollTop();
    if (scrollTop > 100) {
      if (scrollTop > lastScrollTop) {
        header.slideUp();
      } else {
        header.slideDown();
      }
    }
    lastScrollTop = scrollTop;
  });

  // let originalHeaderClasses = '';
  //
  // $('.header__bag').on('click', function(event) {
  //   event.preventDefault();
  //
  //   // Если modal активен, закрываем его и восстанавливаем оригинальные классы
  //   if ($('.bag-modal').hasClass('active')) {
  //     $('.bag-modal').removeClass('active');
  //     $('.main-page .header').removeClass('bg-white').attr('class', originalHeaderClasses); // Восстанавливаем классы
  //   } else {
  //     originalHeaderClasses = $('.header').attr('class'); // Сохраняем классы
  //     $('.main-page .header').removeClass().addClass('header bg-white'); // Заменяем на bg-white
  //     $('.bag-modal').addClass('active'); // Открываем modal
  //     $('.header__nav-drop').removeClass('active');
  //     $('.header__burger').removeClass('active'); // Закрываем меню и убираем класс с бургер-иконки
  //   }
  // });
  //
  // $('.header__burger').on('click', function(event) {
  //   event.preventDefault();
  //
  //
  //   if ($('.header__nav-drop').hasClass('active')) {
  //     $('.header__nav-drop').removeClass('active');
  //     $('.header__burger').removeClass('active');
  //     $('.main-page .header').attr('class', originalHeaderClasses);
  //   } else {
  //     originalHeaderClasses = $('.main-page .header').attr('class');
  //     $('.main-page .header').removeClass().addClass('header bg-white');
  //     $('.header__nav-drop').addClass('active');
  //     $('.header__burger').addClass('active');
  //     $('.bag-modal').removeClass('active');
  //   }
  // });
  //
  // $(document).on('click', function(event) {
  //   if (!$(event.target).closest('.bag-modal, .header__bag, .header__nav-drop, .header__burger').length) {
  //     $('.bag-modal').removeClass('active');
  //     $('.header__nav-drop').removeClass('active');
  //     $('.header__burger').removeClass('active');
  //     $('.main-page .header').removeClass('bg-white').attr('class', originalHeaderClasses);
  //   }
  // });
  let originalHeaderClasses = '';

// Обработка клика на .header__bag
  $('.header__bag').on('click', function (event) {
    event.preventDefault();

    if ($('.bag-modal').hasClass('active')) {
      $('.bag-modal').removeClass('active');
      $('.main-page .header').removeClass('bg-white').attr('class', originalHeaderClasses);
    } else {
      originalHeaderClasses = $('.header').attr('class');
      $('.main-page .header').removeClass().addClass('header bg-white');
      $('.bag-modal').addClass('active');
      $('.header__nav-drop').removeClass('active');
      $('.header__burger').removeClass('active');
    }
  });

// Обработка клика на .header__burger
  $('.header__burger').on('click', function (event) {
    event.preventDefault();

    if ($('.header__nav-drop').hasClass('active')) {
      $('.header__nav-drop').removeClass('active');
      $('.header__burger').removeClass('active');
      $('.main-page .header').attr('class', originalHeaderClasses);
    } else {
      originalHeaderClasses = $('.main-page .header').attr('class');
      $('.main-page .header').removeClass().addClass('header bg-white');
      $('.header__nav-drop').addClass('active');
      $('.header__burger').addClass('active');
      $('.bag-modal').removeClass('active');
    }
  });

// Обработка кликов вне модалок и дропа
  $(document).on('click', function (event) {
    if (
      !$(event.target).closest('.bag-modal, .header__bag, .header__nav-drop, .header__burger, .header__search').length
    ) {
      $('.bag-modal').removeClass('active');
      $('.header__nav-drop').removeClass('active');
      $('.header__burger').removeClass('active');
      $('.main-page .header').removeClass('bg-white').attr('class', originalHeaderClasses);

      // Скрытие поиска при клике вне области
      $('.header__search').removeClass('active');
      $('.header__search-drop').removeClass('active');
    }
  });

// Обработка клика на .header__search-a
  $('.header__search-a').on('click', function (event) {
    event.preventDefault();
    const $search = $(this).closest('.header__search');

    if ($search.hasClass('active')) {
      $search.removeClass('active');
      $search.find('.header__search-drop').removeClass('active');
    } else {
      $search.addClass('active');
    }
  });

// Показ .header__search-drop при фокусе
  $('.header__search-input').on('focus', function () {
    $(this).siblings('.header__search-drop').addClass('active');
  });

// Скрытие .header__search-drop при потере фокуса
  $('.header__search-input').on('blur', function () {
    const $search = $(this).closest('.header__search');

    setTimeout(() => {
      // Проверяем, если фокус не на дропе
      if (!$search.find(':focus').length) {
        $search.find('.header__search-drop').removeClass('active');
      }
    }, 200); // Задержка, чтобы дать время обработать клик по дропу
  });




  let swiperInstance;
  let section2ItemsCopied = false;

  function initializeSwiper() {
    if (!swiperInstance) {
      swiperInstance = new Swiper('.swiper-container', {
        direction: 'vertical',
        effect: "creative",
        speed: 500,
        creativeEffect: {
          prev: {
            shadow: true,
            translate: [0, 0, -1],
          },
          next: {
            translate: [0, "100%", -1],
          },
        },
        watchSlidesProgress: true,
        watchSlidesVisibility: true,
        mousewheel: {
          forceToAxis: true,
          sensitivity: 0.5,
          thresholdDelta: 50,
          releaseOnEdges: true,
        },
        pagination: {
          el: '.swiper-pagination',
          clickable: false,
        },
        on: {
          slideChange: function () {
            const activeSlide = this.slides[this.activeIndex];
            const header = document.querySelector('header.header');

            if (activeSlide.classList.contains('fon-black')) {
              header.classList.add('bg-transparent');
              header.classList.remove('bg-white');
            } else if (activeSlide.classList.contains('banner')) {
              console.log('banner')
              header.classList.add('bg-white');
              header.classList.remove('bg-transparent');
            } else {
              header.classList.remove('bg-transparent');
              header.classList.remove('bg-white');
            }
          },
        },
      });
    }
  }

  function destroySwiper() {
    if (swiperInstance) {
      swiperInstance.destroy(true, true);
      swiperInstance = null;
    }
  }

  function moveSection2Items() {
    const section2Items = document.querySelectorAll('.section2__item');
    const swiperWrapper = document.querySelector('.swiper-wrapper');
    const bannerSlide = document.querySelector('.banner');
    const section2Slide = document.querySelector('.section2.swiper-slide');

    section2Items.forEach(item => {
      const newSlide = document.createElement('div');
      newSlide.classList.add('swiper-slide');
      newSlide.innerHTML = item.outerHTML;
      swiperWrapper.insertBefore(newSlide, bannerSlide.nextElementSibling);
    });

    section2ItemsCopied = true;

    if (section2Slide) {
      section2Slide.remove();
    }
  }

  function checkScreenWidth() {
    const screenWidth = window.innerWidth;

    if (screenWidth <= 1000) {
      if (!section2ItemsCopied) {
        moveSection2Items();
      }
      initializeSwiper();
    } else {
      destroySwiper();
      initializeSwiper();
    }
  }

  checkScreenWidth();
  window.addEventListener('resize', checkScreenWidth);

  var $slider = $('.section4__slider');
  $slider.owlCarousel({
    loop: true,
    center: false,
    margin: 18,
    nav: true,
    navText: [
      '<img src="images/sld-back.svg">',
      '<img src="images/sld-next.svg">'
    ],
    responsive: {
      0: {
        items: 1
      },
      600: {
        items: 1
      },
      1001: {
        items: 4
      }
    }
  });

  var $prdSld = $('.product__img-sld');
  $prdSld.owlCarousel({
    loop: true,
    center: false,
    margin: 0,
    nav: true,
    navText: [
      '<img src="images/sld-back.svg">',
      '<img src="images/sld-next.svg">'
    ],
    items: 1

  })

  //---modal
  $('.toggler').on('click', function (e) {
    e.preventDefault();
    var $this = $(e.currentTarget);
    var target = $this.data('target');
    $('.modal').removeClass('_active');
    $('body').removeClass('_modal-open');
    $('.modal__backdrop').fadeOut();

    $("#" + $(this).data("target")).toggleClass('_active');
    $('.modal__backdrop').fadeIn();
    $("#" + $(this).data("target")).closest('body').toggleClass('_modal-open');
  });

  $('.modal__close, .modal__mask, .modal__backdrop').on('click', function (e) {
    e.preventDefault();

    $('.modal').removeClass('_active');
    $('.modal__backdrop').fadeOut();
    $('body').removeClass('_modal-open');
  });
  // modal-sort
  $(document).on('click', '.modal-filter__item-sort > a', function (e) {
    e.preventDefault(); // Предотвращаем стандартное поведение ссылки
    $('.modal-filter__item-sort > a').removeClass('active'); // Убираем класс active у всех
    $(this).addClass('active'); // Добавляем класс active к текущему элементу
  });

  // choose-color
  $('.choose-color__list input[type="radio"]').on('change', function() {
    $('.choose-color__list label').removeClass('active');
    var selectedColor = $(this).val();
    $(this).closest('label').toggleClass('active')
    $('.choose-color__header > span').text(selectedColor);
  });

  // detail-accardion
  $('.detail-accardion__header:first, .accardion__header:first').addClass('active');
  $('.detail-accardion__content:first, .accardion__content:first').slideDown();
  $('.detail-accardion__header, .accardion__header').click(function() {
    $(this).next('.detail-accardion__content, .accardion__content').slideToggle();
    $(this).toggleClass('active');
    $('.detail-accardion__content, .accardion__content').not($(this).next()).slideUp();
    $('.detail-accardion__header, .accardion__header').not($(this)).removeClass('active');
  });

  //account tab
  $('.tab__item:first-child').addClass('active');
  $('.tab__nav a:first-child').addClass('active');
  $('.tab__nav a').not('.logout').on('click', function(event) {
    event.preventDefault();
    $('.tab__nav a').removeClass('active');
    $('.tab__item').removeClass('active');
    $(this).addClass('active');
    var target = $(this).attr('href');
    $(target).addClass('active');
  });
  $('.tab__nav a.logout').on('click', function(event) {
    event.preventDefault();
    alert('You have logged out!');
  });

});
