
let activeCollection = null;

let cart = JSON.parse(localStorage.getItem("adaaCart")) || [];

function saveCart() {
    localStorage.setItem("adaaCart", JSON.stringify(cart));
}

/* =========================================
   PRODUCT DATA
========================================= */

const products = {

    suits: [
        {
            name: "Designer Suit 01",
            price: 1499,
            image: "images/suits/suit 1.jpg"
        },
        {
            name: "Designer Suit 02",
            price: 1699,
            image: "images/suits/suit 2.jpg"
        },
        {
            name: "Designer Suit 03",
            price: 1899,
            image: "images/suits/suit 3.jpg"
        }
    ],

    kurtis: [
        {
            name: "Elegant Kurti 01",
            price: 899,
            image: "images/kurtis/kurti 1.jpg"
        },
        {
            name: "Elegant Kurti 02",
            price: 999,
            image: "images/kurtis/kurti 2.jpg"
        },
        {
            name: "Elegant Kurti 03",
            price: 1199,
            image: "images/kurtis/kurti 3.jpg"
        }
    ],

    lehengas: [
        {
            name: "Designer Lehenga 01",
            price: 2999,
            image: "images/lehengas/lehenga 1.jpg"
        },
        {
            name: "Designer Lehenga 02",
            price: 3499,
            image: "images/lehengas/lehenga 2.jpg"
        },
        {
            name: "Designer Lehenga 03",
            price: 3999,
            image: "images/lehengas/lehenga 3.jpg"
        }
    ],

    stitching: [
        {
            name: "Custom Stitching 01",
            price: 799,
            image: "images/stitching/stitching 1.jpg"
        },
        {
            name: "Custom Stitching 02",
            price: 999,
            image: "images/stitching/stitching 2.jpg"
        },
        {
            name: "Custom Stitching 03",
            price: 1299,
            image: "images/stitching/stitching 3.jpg"
        }
    ]

};


/* =========================================
   SHOW COLLECTION
========================================= */

function showCollection(collection) {

    const showcase = document.getElementById("collection-showcase");
    const title = document.getElementById("showcase-title");
    const description = document.getElementById("showcase-description");
    const grid = document.getElementById("showcase-grid");

    /* Same collection clicked again */

    if (activeCollection === collection) {

        grid.innerHTML = "";
        showcase.style.display = "none";

        activeCollection = null;

        return;
    }


    /* New collection */

    activeCollection = collection;

    let collectionTitle = "";
    let collectionDescription = "";


    if (collection === "suits") {

        collectionTitle = "Designer Suits";

        collectionDescription =
            "Explore our curated collection of designer suits.";

    }

    else if (collection === "kurtis") {

        collectionTitle = "Elegant Kurtis";

        collectionDescription =
            "Explore our elegant kurti collection.";

    }

    else if (collection === "lehengas") {

        collectionTitle = "Designer Lehengas";

        collectionDescription =
            "Explore our designer lehenga collection.";

    }

    else if (collection === "stitching") {

        collectionTitle = "Custom Stitching";

        collectionDescription =
            "Explore our custom stitching collection.";

    }


    title.textContent = collectionTitle;

    description.textContent = collectionDescription;


    /* Clear old products */

    grid.innerHTML = "";


    /* Create product cards */

    products[collection].forEach(function(product) {

        const item = document.createElement("div");

        item.className = "showcase-item";


        item.innerHTML = `

            <img
                src="${product.image}"
                alt="${product.name}"
            >

            <div class="product-info">

                <h3>${product.name}</h3>

                <p class="product-price">
                    ₹${product.price}
                </p>

                <div class="product-buttons">

                    <button
                        class="add-cart-btn"
                        onclick="addToCart('${product.name}', ${product.price}, '${product.image}')"
                    >
                        Add to Cart
                    </button>

                    <button
                        class="buy-now-btn"
                        onclick="buyNow('${product.name}', ${product.price}, '${product.image}')"
                    >
                        Buy Now
                    </button>

                </div>

            </div>

        `;

        grid.appendChild(item);

    });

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

    showCartPopup(
        name + " added to your cart!",
        "shopping"
    );
}

function buyNow(name, price, image) {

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

    showCartPopup(
        name + " added to your cart!",
        "cart"
    );
}
    /* Show showcase */

    showcase.style.display = "block";


    showcase.scrollIntoView({
        behavior: "smooth"
    });

}
/* ===== FASHION SLIDER ===== */

let currentSlide = 0;

const slides = document.querySelectorAll(".fashion-slide");
const dots = document.querySelectorAll(".slider-dot");

function showSlide(index) {

    if (index >= slides.length) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = slides.length - 1;
    } else {
        currentSlide = index;
    }

    slides.forEach(function(slide) {
        slide.classList.remove("active");
    });

    dots.forEach(function(dot) {
        dot.classList.remove("active");
    });

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function previousSlide() {
    showSlide(currentSlide - 1);
}

function goToSlide(index) {
    showSlide(index);
}

/* Automatic sliding */

setInterval(function() {
    nextSlide();
}, 5000);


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

    showCartPopup(
        name + " added to your cart!"
    );
}


function buyNow(name, price, image) {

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

    showCartPopup(
        name + " added to your cart!"
    );
}

function showCartPopup(message) {

    const popup = document.createElement("div");

    popup.className = "cart-popup";

    popup.innerHTML = `
        <div class="cart-popup-box">

            <div class="cart-popup-icon">
                ✦
            </div>

            <h3>ADAA Boutique</h3>

            <p>${message}</p>

            <button id="cart-popup-ok">
                Continue to Cart
            </button>

        </div>
    `;

    document.body.appendChild(popup);

    document
        .getElementById("cart-popup-ok")
        .addEventListener("click", function() {

            window.location.href = "cart.html";

        });
}

setInterval(function() {
    nextSlide();
}, 5000);


function showCartPopup(name) {

    const popup = document.createElement("div");

    popup.className = "cart-popup";

    popup.innerHTML = `
        <div class="cart-popup-box">

            <h3>✓ Added to Cart</h3>

            <p>
                <strong>${name}</strong>
                
            </p>

            <div class="cart-popup-buttons">

                <button
                    class="continue-shopping-btn"
                    onclick="this.closest('.cart-popup').remove()">
                    Continue Shopping
                </button>

                <button
                    class="continue-cart-btn"
                    onclick="window.location.href='cart.html'">
                    Continue to Cart
                </button>

            </div>

        </div>
    `;

    document.body.appendChild(popup);
}