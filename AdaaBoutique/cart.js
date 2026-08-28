/* =========================================
   ADAA BOUTIQUE — CART SYSTEM
========================================= */

let cart = JSON.parse(localStorage.getItem("adaaCart")) || [];


/* =========================================
   SAVE CART
========================================= */

function saveCart() {
    localStorage.setItem("adaaCart", JSON.stringify(cart));
}


/* =========================================
   ADD TO CART
========================================= */

function addToCart(name, price, image) {

    const existingProduct = cart.find(
        item => item.name === name
    );

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            name: name,
            price: Number(price),
            image: image,
            quantity: 1
        });

    }

    saveCart();

    alert(name + " added to cart!");

    updateCartCount();
}


/* =========================================
   REMOVE FROM CART
========================================= */

function removeFromCart(index) {

    cart.splice(index, 1);

    saveCart();

    displayCart();
}


/* =========================================
   CHANGE QUANTITY
========================================= */

function changeQuantity(index, change) {

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    saveCart();

    displayCart();
}


/* =========================================
   DISPLAY CART
========================================= */

function displayCart() {

    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    if (!cartItems) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">

                <h2>Your Cart is Empty</h2>

                <p>
                    Explore our collection and add
                    something beautiful to your cart.
                </p>

            </div>
        `;

        if (cartTotal) {
            cartTotal.textContent = "0";
        }

        return;
    }


    let total = 0;


    cart.forEach(function(item, index) {

        const itemTotal =
            item.price * item.quantity;

        total += itemTotal;


        const cartItem =
            document.createElement("div");

        cartItem.className = "cart-item";


        cartItem.innerHTML = `

            <div class="cart-product">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >

                <div>

                    <h3>${item.name}</h3>

                    <p>
                        ₹${item.price}
                    </p>

                </div>

            </div>


            <div class="quantity-controls">

                <button
                    onclick="changeQuantity(${index}, -1)"
                >
                    −
                </button>

                <span>
                    ${item.quantity}
                </span>

                <button
                    onclick="changeQuantity(${index}, 1)"
                >
                    +
                </button>

            </div>


            <div class="item-total">

                ₹${itemTotal}

            </div>


            <button
                class="remove-btn"
                onclick="removeFromCart(${index})"
            >
                Remove
            </button>

        `;


        cartItems.appendChild(cartItem);

    });


    if (cartTotal) {

        cartTotal.textContent =
            total.toLocaleString("en-IN");

    }
}


/* =========================================
   CART COUNT
========================================= */

function updateCartCount() {

    const cartLinks =
        document.querySelectorAll(
            'a[href="cart.html"]'
        );

    let count = 0;

    cart.forEach(function(item) {

        count += item.quantity;

    });


    cartLinks.forEach(function(link) {

        link.innerHTML =
            `🛒 Cart (${count})`;

    });

}


/* =========================================
   CHECKOUT
========================================= */

function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty. Please add a product first.");
        return;
    }

    window.location.href = "checkout.html";
}


/* =========================================
   LOAD CART
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        displayCart();

        updateCartCount();

    }
)