/* =========================================
   ADAA BOUTIQUE — CONFIRMATION
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const orderNumber =
        document.getElementById("order-number");

    if (!orderNumber) return;


    /*
       Create a simple temporary order number.
       Later, the real order number will come
       from the backend/order system.
    */

    const randomNumber =
        Math.floor(100000 + Math.random() * 900000);

    orderNumber.textContent =
        "ADAA-" + randomNumber;

});