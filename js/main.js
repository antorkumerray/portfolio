const headerr= document.getElementById("header-top");
var menu = document.getElementById('menu');
var menuIcon = document.getElementById('nav-icon');

window.addEventListener("scroll", function() {
    headerr.classList.toggle("sticky", window.scrollY > 20);
});

menuIcon.onclick = () => {
    menu.classList.toggle('menuactive')
}

window.onscroll = () => {
    menu.classList.remove('menuactive');
}
