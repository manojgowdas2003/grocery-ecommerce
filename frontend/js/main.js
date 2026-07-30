// =====================================
// BANNER SLIDER
// =====================================

let images = [

    "images/Banner1.PNG",

    "images/Banner2.PNG",

    "images/Banner3.PNG"

];

let currentImage = 0;

function slideBanner(){

    let slider =
        document.getElementById("slider");

    if(!slider) return;

    currentImage++;

    if(currentImage >= images.length){

        currentImage = 0;

    }

    slider.src = images[currentImage];

}





// =====================================
// FLASH SALE COUNTDOWN
// =====================================

function startCountdown(){

    let totalSeconds = 12 * 60 * 60;

    setInterval(function(){

        let hours =
            Math.floor(totalSeconds / 3600);

        let minutes =
            Math.floor((totalSeconds % 3600) / 60);

        let seconds =
            totalSeconds % 60;

        if(document.getElementById("hours")){

            document.getElementById("hours").innerText =
                String(hours).padStart(2,'0');

            document.getElementById("minutes").innerText =
                String(minutes).padStart(2,'0');

            document.getElementById("seconds").innerText =
                String(seconds).padStart(2,'0');

        }

        if(totalSeconds > 0){

            totalSeconds--;

        }

    },1000);

}




// =====================================
// INITIALIZE PAGES
// =====================================

window.onload = function () {

    if (typeof checkUser === "function") checkUser();

    if (typeof updateCartCount === "function") updateCartCount();

    if (typeof loadProducts === "function") loadProducts();

    if (typeof loadCartPage === "function") loadCartPage();

    if (typeof loadOrders === "function") loadOrders();

    if (typeof loadAdminProducts === "function") loadAdminProducts();

    if (typeof loadAdminOrders === "function") loadAdminOrders();

    if (typeof loadDashboard === "function") loadDashboard();

    if (typeof loadRecentOrders === "function") loadRecentOrders();

    if (typeof loadLowStockProducts === "function") loadLowStockProducts();

    if (document.getElementById("slider")) {
        setInterval(slideBanner, 3000);
    }

    startCountdown();

};