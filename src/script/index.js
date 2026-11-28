const hamburgerIcon = document.getElementById('hamburger-icon')
const overlay = document.getElementById('overlay')
const iconClose = document.getElementById('icon-close')


hamburgerIcon.addEventListener('click', () => {
    console.log("clicked");
    
    overlay.classList.remove('opacity-0')
    overlay.classList.remove('pointer-events-none')

    overlay.classList.add('opacity-100')

    document.body.classList.add('overflow-hidden')
})

iconClose.addEventListener('click', () => {
    overlay.classList.add('opacity-0')
    overlay.classList.add('pointer-events-none')

    overlay.classList.remove('opacity-100')

    document.body.classList.remove('overflow-hidden')
})