import '../scss/style.scss'

console.log('It works!')

// ===== 1. BURGER MENU =====
const burgerBtn = document.querySelector('.header__menu-btn')
const menu = document.querySelector('.menu')
const menuCloseBtn = document.querySelector('.menu__btn--close')

// Открыть меню
if (burgerBtn) {
  burgerBtn.addEventListener('click', () => {
    menu.classList.add('menu--open')
  })
}

// Закрыть меню
if (menuCloseBtn) {
  menuCloseBtn.addEventListener('click', () => {
    menu.classList.remove('menu--open')
  })
}

// Закрыть меню при клике на оверлей
const menuOverlay = document.querySelector('.menu-overlay')
if (menuOverlay) {
  menuOverlay.addEventListener('click', () => {
    menu.classList.remove('menu--open')
  })
}

// ===== 2. КНОПКИ "ПОКАЗАТЬ ВСЁ" =====
// Для brands
const brandsShowBtn = document.querySelector('.brands__show-btn')
const brandsSection = document.querySelector('.brands')

if (brandsShowBtn) {
  const btnText = brandsShowBtn.querySelector('.show-btn__text')
  const btnArrow = brandsShowBtn.querySelector('.show-btn__arrow')
  let isExpanded = false

  brandsShowBtn.addEventListener('click', () => {
    if (isExpanded) {
      btnText.textContent = 'Показать всё'
      btnArrow.style.transform = 'rotate(180deg)'
      brandsSection.classList.remove('brands--expanded')
      isExpanded = false
    } else {
      btnText.textContent = 'Скрыть'
      btnArrow.style.transform = 'rotate(0deg)'
      brandsSection.classList.add('brands--expanded')
      isExpanded = true
    }
  })
}

// Для repair-types
const repairShowBtn = document.querySelector('.repair-types__show-btn')
const repairSection = document.querySelector('.repair-types')

if (repairShowBtn) {
  const btnText = repairShowBtn.querySelector('.show-btn__text')
  const btnArrow = repairShowBtn.querySelector('.show-btn__arrow')
  let isExpanded = false

  repairShowBtn.addEventListener('click', () => {
    if (isExpanded) {
      btnText.textContent = 'Показать всё'
      btnArrow.style.transform = 'rotate(180deg)'
      repairSection.classList.remove('repair-types--expanded')
      isExpanded = false
    } else {
      btnText.textContent = 'Скрыть'
      btnArrow.style.transform = 'rotate(0deg)'
      repairSection.classList.add('repair-types--expanded')
      isExpanded = true
    }
  })
}

// ===== 3. SWIPER СЛАЙДЕРЫ =====
// Swiper для brands
const brandsSwiper = new Swiper('.brands__swiper', {
  slidesPerView: 'auto',
  spaceBetween: 16,
  pagination: {
    el: '.brands__swiper .swiper-pagination',
    clickable: true
  },
  breakpoints: {
    768: {
      enabled: false
    }
  }
})

// Swiper для repair-types
const repairSwiper = new Swiper('.repair-types__swiper', {
  slidesPerView: 'auto',
  spaceBetween: 16,
  pagination: {
    el: '.repair-types__swiper .swiper-pagination',
    clickable: true
  },
  breakpoints: {
    768: {
      enabled: false
    }
  }
})

// ===== 3. КНОПКА "ЧИТАТЬ ДАЛЕЕ" =====
const moreLink = document.querySelector('.services__more-link')
const moreLinkText = document.querySelector('.services__more-text')
const extendedParagraph = document.querySelector(
  '.services__paragraph--extended'
)

if (moreLink && extendedParagraph && moreLinkText) {
  let isExpanded = false

  moreLink.addEventListener('click', (e) => {
    e.preventDefault()

    if (isExpanded) {
      moreLinkText.textContent = 'Читать далее'
      moreLink.classList.remove('services__more-link--expanded')
      extendedParagraph.style.maxHeight = '2.6em'
      extendedParagraph.style.overflow = 'hidden'
      isExpanded = false
    } else {
      moreLinkText.textContent = 'Скрыть'
      moreLink.classList.add('services__more-link--expanded')
      extendedParagraph.style.maxHeight = 'none'
      extendedParagraph.style.overflow = 'visible'
      isExpanded = true
    }
  })
}

// Swiper для prices
const pricesSwiper = new Swiper('.prices__swiper', {
  slidesPerView: 'auto',
  spaceBetween: 16,
  pagination: {
    el: '.prices__swiper .swiper-pagination',
    clickable: true
  },
  breakpoints: {
    768: {
      enabled: false
    }
  }
})
