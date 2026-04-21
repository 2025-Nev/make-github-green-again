/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

if (navToggle) {
    navToggle.addEventListener('click', () => navMenu.classList.add('show-menu'))
}

/*=============== REMOVE MENU MOBILE ===============*/
if (navClose) {
    navClose.addEventListener('click', () => navMenu.classList.remove('show-menu'))
}

const navLinks = document.querySelectorAll('.nav__link')
navLinks.forEach(link => link.addEventListener('click', () => navMenu.classList.remove('show-menu')))

/*=============== SWIPER HOME ===============*/
const swiperHome = new Swiper('.home__swiper', {
    loop: true,
    grabCursor: true,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
})

/*=============== CHANGE HEADER STYLES ===============*/
const header = document.getElementById('header')

window.addEventListener('scroll', () => {
    header.classList.toggle('scroll-header', window.scrollY >= 50)
})

/*=============== GSAP ANIMATION ===============*/
gsap.from('.home__title', { opacity: 0, y: -30, duration: 1, delay: .3 })
gsap.from('.home__subtitle', { opacity: 0, y: -20, duration: 1, delay: .5 })
gsap.from('.home__button', { opacity: 0, y: 20, duration: 1, delay: .7 })
gsap.from('.home__img', { opacity: 0, x: 100, duration: 1, delay: .5 })
