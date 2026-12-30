const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.backgroundColor = '#917d63';
    } else {
        header.style.backgroundColor = 'transparent';
    }
});