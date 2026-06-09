// COUNTER

const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {

const updateCount = () => {

const target = +counter.getAttribute('data-target');
const count = +counter.innerText.replace(/\D/g,'');

const increment = target / 100;

if(count < target){

counter.innerText = Math.ceil(count + increment);

setTimeout(updateCount,20);

}
else{

if(target == 98){
    counter.innerText = target + "%";
}
else{
    counter.innerText = target + "+";
}

}

};

updateCount();

});


// SCROLL ANIMATION

window.addEventListener("scroll",()=>{

let reveals=document.querySelectorAll(".service-card,.plan-card,.about,.contact");

reveals.forEach(el=>{

let windowHeight=window.innerHeight;
let top=el.getBoundingClientRect().top;

if(top<windowHeight-100){
el.classList.add("active");
}

});

});
const cards = document.querySelectorAll(".stat-card");

window.addEventListener("scroll",()=>{

cards.forEach(card=>{

let position = card.getBoundingClientRect().top;

if(position < window.innerHeight - 100){
card.classList.add("show");
}

});

});
const aboutSection = document.querySelector(".about");

window.addEventListener("scroll",()=>{

const position = aboutSection.getBoundingClientRect().top;

if(position < window.innerHeight - 100){
    aboutSection.classList.add("show");
}

});
window.addEventListener("load",()=>{

    const preloader =
    document.getElementById("preloader");

    setTimeout(()=>{

        preloader.classList.add("preloader-hide");

    },3000);

});
const processItems = document.querySelectorAll(".timeline-item");

window.addEventListener("scroll",()=>{

    processItems.forEach(item=>{

        const top = item.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){
            item.classList.add("show");
        }

    });

});
const clientCards =
document.querySelectorAll(".client-card");

window.addEventListener("scroll",()=>{

clientCards.forEach(card=>{

const top =
card.getBoundingClientRect().top;

if(top < window.innerHeight - 100){

card.classList.add("show");

}

});

});
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        item.classList.toggle("active");

    });

});
const techCards = document.querySelectorAll('.tech-card');

window.addEventListener('scroll', () => {

    techCards.forEach(card => {

        const cardTop = card.getBoundingClientRect().top;

        if(cardTop < window.innerHeight - 100){
            card.classList.add('show');
        }

    });

});