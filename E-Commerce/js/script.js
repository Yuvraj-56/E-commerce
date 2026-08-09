// ==========================================
// Countdown
// ==========================================

let days=3;
let hours=23;
let minutes=19;
let seconds=56;

const timer=setInterval(()=>{

    seconds--;

    if(seconds<0){

        seconds=59;
        minutes--;

    }

    if(minutes<0){

        minutes=59;
        hours--;

    }

    if(hours<0){

        hours=23;
        days--;

    }

    if(days<0){

        clearInterval(timer);

    }

    document.querySelector(".days").innerText=days.toString().padStart(2,"0");
    document.querySelector(".hours").innerText=hours.toString().padStart(2,"0");
    document.querySelector(".minutes").innerText=minutes.toString().padStart(2,"0");
    document.querySelector(".seconds").innerText=seconds.toString().padStart(2,"0");

},1000);
// Search Box
const searchInput=document.querySelector(".search-box input");

searchInput.addEventListener("keyup",()=>{

    console.log(searchInput.value);

});
// Wishlist
const hearts=document.querySelectorAll(".fa-heart");

hearts.forEach(icon=>{

    icon.addEventListener("click",()=>{

        icon.classList.toggle("fa-solid");

        icon.classList.toggle("fa-regular");

    });

});
// Add To Cart
const cartButtons=document.querySelectorAll(".add-cart");

cartButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        button.innerText="Added ✓";

    });

});
//Music countdown
let musicDays = 5;
let musicHours = 23;
let musicMinutes = 59;
let musicSeconds = 35;

setInterval(() => {

    musicSeconds--;

    if (musicSeconds < 0) {
        musicSeconds = 59;
        musicMinutes--;
    }

    if (musicMinutes < 0) {
        musicMinutes = 59;
        musicHours--;
    }

    if (musicHours < 0) {
        musicHours = 23;
        musicDays--;
    }

    document.querySelector(".music-days").textContent =
        String(musicDays).padStart(2, "0");

    document.querySelector(".music-hours").textContent =
        String(musicHours).padStart(2, "0");

    document.querySelector(".music-minutes").textContent =
        String(musicMinutes).padStart(2, "0");

    document.querySelector(".music-seconds").textContent =
        String(musicSeconds).padStart(2, "0");

}, 1000);
// ==========================================
// ACCOUNT DROPDOWN
// ==========================================

const accountIcon = document.querySelector(".account-icon");
const accountDropdown = document.querySelector(".account-dropdown");

if (accountIcon && accountDropdown) {

    accountIcon.addEventListener("click", function (e) {

        e.stopPropagation();

        accountDropdown.classList.toggle("active");

    });

    document.addEventListener("click", function () {

        accountDropdown.classList.remove("active");

    });

    accountDropdown.addEventListener("click", function (e) {

        e.stopPropagation();

    });

}
// to select size
const sizeButtons = document.querySelectorAll(".size-btn");

sizeButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        sizeButtons.forEach(function(btn) {
            btn.classList.remove("selected");
        });

        this.classList.add("selected");

    });

});