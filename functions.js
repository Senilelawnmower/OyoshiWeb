const imone = document.querySelector('#imone');
const imtwo = document.querySelector('#imtwo');
const about = document.querySelector('#about');
const sushiR = document.querySelector('#sushiR');
const sushiL = document.querySelector('#sushiL');
const contactUs = document.getElementById('contactHeading');
const n = document.querySelector('header');



window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        n.style.backgroundColor = '#917d63';
    } else {
        n.style.backgroundColor = 'transparent';
    }
});
let i = 0;
let ione = true;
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
if(ione==true){
imtwo.style.backgroundImage = `url(${images[i]})`;
imtwo.style.opacity = 1;
ione = false;
}
else{
    imone.style.backgroundImage = `url(${images[i]})`;
    imtwo.style.opacity = 0;
    ione = true;
}
}

const obs = new IntersectionObserver((scroll) => {
    if(scroll[0].isIntersecting){
        sushiR.style.transform = 'translateX(0)';
        sushiL.style.transform = 'translateX(0)';
    }
    else if(!scroll[0].isIntersecting){
        sushiR.style.transform = 'translateX(300px)';
        sushiL.style.transform = 'translateX(-300px)';
    }
});
obs.observe(about);

const obs2 = new IntersectionObserver((scroll) => {


});
obs2.observe(contactUs);
