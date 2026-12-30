
const n = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        n.style.backgroundColor = '#917d63';
    } else {
        n.style.backgroundColor = 'transparent';
    }
});
let i = 0;
const images = ['Insidearea.png', 'tableArea.png', 'barthingy.png'];
const home = document.querySelector('#home');
setInterval(() => {
    cycleImages();
}, 5000);

function cycleImages(){
i++;
if(i >= images.length){
    i=0;
}
home.style.backgroundImage = `url(${images[i]})`;
}
