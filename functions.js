const imone = document.querySelector('#imone');
const imtwo = document.querySelector('#imtwo');
const about = document.querySelector('#about');
const sushiR = document.querySelector('#sushiR');
const sushiL = document.querySelector('#sushiL');
const contactUs = document.getElementById('contactHeading');
const address = document.getElementById('address');
const phone = document.getElementById('phone');
const email = document.getElementById('email');
const hours = document.getElementById('hours');
const bowl = document.getElementById('bowl');
const iceCream = document.getElementById('IceCream');
const sashimi = document.getElementById('sashimi');
const carlee = document.getElementById('carlee');
const tictac = document.getElementById('tictac');
const facebook = document.getElementById('facebook');
const instagram = document.getElementById('instagram');
const end = document.querySelector('#end');
const n = document.querySelector('header');



window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        n.style.backgroundColor = '#C8AA78';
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
    if(scroll[0].isIntersecting){
        contactUs.style.transform = 'translateX(0)';
        address.style.transform = 'translateX(0)';
        phone.style.transform = 'translateX(0)';
        email.style.transform = 'translateX(0)';
        hours.style.transform = 'translateX(0)';
        bowl.style.transform = 'translateY(0) rotate(0deg)';
        iceCream.style.transform = 'translateX(0) rotate(0deg)';
        sashimi.style.transform = 'translateY(0)';
        carlee.style.transform = 'translateX(0) rotate(0deg)';


    }
    else{
        contactUs.style.transform = 'translateX(500px)';
        address.style.transform = 'translateX(500px)';
        phone.style.transform = 'translateX(500px)';
        email.style.transform = 'translateX(500px)';
        hours.style.transform = 'translateX(500px)';
        bowl.style.transform = 'translateY(500px) rotate(180deg)';
        iceCream.style.transform = 'translateX(500px) rotate(360deg)';
        sashimi.style.transform = 'translateY(525px)';
        carlee.style.transform = 'translateX(500px) rotate(360deg)';
    
    }


});
obs2.observe(contactUs);

obs3 = new IntersectionObserver((scroll) => {
    if(scroll[0].isIntersecting){
        tictac.style.transform = 'translateY(0)';
        facebook.style.transform = 'translateY(0)';
        instagram.style.transform = 'translateY(0)';
    }
    else{
        tictac.style.transform = 'translateY(500px)';
        facebook.style.transform = 'translateY(500px)';
        instagram.style.transform = 'translateY(500px)';
    }
});
obs3.observe(end);