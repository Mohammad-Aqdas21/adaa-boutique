/* =========================================
   ADAA BOUTIQUE — CHECKOUT SYSTEM
========================================= */

let cart = JSON.parse(
    localStorage.getItem("adaaCart")
) || [];


/* =========================================
   DISPLAY CHECKOUT ITEMS
========================================= */

function displayCheckout() {

    const checkoutItems =
        document.getElementById("checkout-items");

    const checkoutTotal =
        document.getElementById("checkout-total");


    if (!checkoutItems) {
        return;
    }


    checkoutItems.innerHTML = "";


    if (cart.length === 0) {

        checkoutItems.innerHTML = `
            <p>
                Your cart is empty.
            </p>
        `;

        if (checkoutTotal) {
            checkoutTotal.textContent = "0";
        }

        return;
    }


    let total = 0;


    cart.forEach(function(item) {

        const itemTotal =
            Number(item.price) *
            Number(item.quantity);


        total += itemTotal;


        const product =
            document.createElement("div");

        product.className =
            "checkout-item";


        product.innerHTML = `

            <img
                src="${item.image}"
                alt="${item.name}"
            >

            <div class="checkout-item-info">

                <h3>
                    ${item.name}
                </h3>

                <p>
                    ₹${item.price}
                    ×
                    ${item.quantity}
                </p>

                <p>
                    Subtotal:
                    ₹${itemTotal}
                </p>

            </div>

        `;


        checkoutItems.appendChild(product);

    });


    if (checkoutTotal) {

        checkoutTotal.textContent =
            total.toLocaleString("en-IN");

    }

}


/* =========================================
   PLACE ORDER
========================================= */

function placeOrder(event) {

    event.preventDefault();


    if (cart.length === 0) {

        alert(
            "Your cart is empty. Please add a product first."
        );

        return;
    }


    const name =
        document.getElementById("name").value.trim();


    if (!name) {

        alert(
            "Please enter your name."
        );

        return;
    }


    alert(
        "Thank you, " +
        name +
        "! Your order has been received."
    );


    /*
       For now this is a demo checkout.

       Later we can connect:
       - WhatsApp ordering
       - Online payment
       - Order database
       - Email confirmation
       - Admin order panel
    */


    localStorage.removeItem("adaaCart");


    window.location.href =
        "index.html";

}


/* =========================================
   PAGE LOAD
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        displayCheckout();


        const form =
            document.getElementById(
                "checkout-form"
            );


        if (form) {

            form.addEventListener(
                "submit",
                placeOrder
            );

        }

    }
);