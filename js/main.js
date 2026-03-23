const navToggle = document.querySelector('.nav_toggle')
const navBar = document.querySelector('.nav_list1')
navToggle.addEventListener('click', () => {
    navBar.classList.toggle('show_menu')
})