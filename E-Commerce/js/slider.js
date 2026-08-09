// ==========================================
// Hero Slider
// ==========================================

const heroImages = [
    "images/hero/iphone.png",
    "images/hero/banner2.png",
    "images/hero/banner3.png",
    "images/hero/banner4.png",
    "images/hero/banner5.png"
];

const heroTitles = [
    "Up to 10% off Voucher",
    "New Collection",
    "Gaming Accessories",
    "Latest Smartphones",
    "Exclusive Deals"
];

const heroImage = document.querySelector(".banner-image img");
const heroHeading = document.querySelector(".banner-content h1");
const dots = document.querySelectorAll(".slider-dots span");

let currentSlide = 0;

function changeSlide(index){

    heroImage.src = heroImages[index];

    heroHeading.innerHTML = heroTitles[index];

    dots.forEach(dot=>dot.classList.remove("active"));

    dots[index].classList.add("active");

}

dots.forEach((dot,index)=>{

    dot.addEventListener("click",()=>{

        currentSlide=index;

        changeSlide(currentSlide);

    });

});