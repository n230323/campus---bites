// CAMPUS BITES - CANTEEN WEBSITE

const gstRate = 0.05;

// Food Details
const foodPrices = {
    "Veg Fried Rice": 80,
    "Chicken Biryani": 150,
    "Masala Dosa": 60,
    "Sandwich": 50,
    "Fresh Juice": 40
};


// Cart Object
let cart = {};


// Function to add items to cart
function addToCart(item) {

    if (cart[item]) {
        cart[item].quantity++;
    } else {

        cart[item] = {
            price: foodPrices[item],
            quantity: 1
        };

    }

    updateCart();

}


// Add to Cart Buttons
document.querySelectorAll(".add-btn").forEach(function (button) {

    button.addEventListener("click", function () {

        let item = button.dataset.item;

        addToCart(item);

    });

});


// Function Declaration - Calculate Subtotal
function calculateSubtotal() {

    let subtotal = 0;

    for (let item in cart) {

        subtotal += cart[item].price * cart[item].quantity;

    }

    return subtotal;

}


// Function Expression - Calculate GST
const getGST = function (subtotal) {

    return subtotal * gstRate;

};


// Arrow Function - Calculate Discount
const getCartDiscount = (subtotal) => {

    if (subtotal >= 300) {
        return subtotal * 0.10;
    }

    return 0;

};


// Update Cart Display
function updateCart() {

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    if (Object.keys(cart).length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

    } else {

        for (let item in cart) {

            let quantity = cart[item].quantity;
            let price = cart[item].price;
            let total = quantity * price;

            let cartRow = document.createElement("div");

            cartRow.className = "cart-item";

            cartRow.innerHTML = `
                <div>
                    <strong>${item}</strong>
                    <p>₹${price} × ${quantity} = ₹${total}</p>
                </div>

                <div>
                    <button class="decrease-btn">−</button>
                    <span>${quantity}</span>
                    <button class="increase-btn">+</button>
                    <button class="remove-btn">Remove</button>
                </div>
            `;

            cartRow.querySelector(".decrease-btn").addEventListener("click", function () {

                cart[item].quantity--;

                if (cart[item].quantity <= 0) {
                    delete cart[item];
                }

                updateCart();

            });

            cartRow.querySelector(".increase-btn").addEventListener("click", function () {

                cart[item].quantity++;

                updateCart();

            });

            cartRow.querySelector(".remove-btn").addEventListener("click", function () {

                delete cart[item];

                updateCart();

            });

            cartItems.appendChild(cartRow);

        }

    }


    // Bill Calculation
    let subtotal = calculateSubtotal();

    let gst = getGST(subtotal);

    let discount = getCartDiscount(subtotal);

    let finalTotal = subtotal + gst - discount;


    document.getElementById("subtotal").textContent =
        subtotal.toFixed(2);

    document.getElementById("gst").textContent =
        gst.toFixed(2);

    document.getElementById("discount").textContent =
        discount.toFixed(2);

    document.getElementById("finalTotal").textContent =
        finalTotal.toFixed(2);
}

// FOOD SEARCH
// =============================================

document.getElementById("searchFood").addEventListener("input", function () {

    let searchValue = this.value.toLowerCase();

    document.querySelectorAll(".food-card").forEach(function (card) {

        let foodName = card.dataset.name.toLowerCase();

        if (foodName.includes(searchValue)) {

            card.style.display = "";

        } else {

            card.style.display = "none";

        }

    });

});


// =============================================
// 9. CHECKOUT
// =============================================

document.getElementById("checkoutBtn").addEventListener("click", function () {

    if (Object.keys(cart).length === 0) {

        alert("Your cart is empty! Please add food items first.");

        return;

    }

    let confirmOrder = confirm("Are you sure you want to place your order?");

    if (confirmOrder) {

        let customerName = prompt("Enter your name to complete the order:");

        if (customerName === null || customerName.trim() === "") {

            alert("Order cancelled. Please enter your name.");

            return;

        }

        let finalTotal =
            Number(document.getElementById("finalTotal").textContent);

        alert(
            "Thank you, " + customerName + "!\n\n" +
            "Your order has been placed successfully.\n" +
            "Total Amount: ₹" + finalTotal.toFixed(2)
        );

        cart = {};

        updateCart();

        document.dispatchEvent(new CustomEvent("orderPlaced", {
            detail: {
                customer: customerName,
                amount: finalTotal
            }
        }));

    }

});


// =============================================
// 10. DARK AND LIGHT THEME
// =============================================

document.getElementById("themeToggle").addEventListener("click", function () {

    document.body.classList.toggle("light-theme");

    if (document.body.classList.contains("light-theme")) {

        this.textContent = "🌙 Dark Mode";

    } else {

        this.textContent = "☀️ Light Mode";

    }

});



// Start the cart with an empty state.
updateCart();

// TYPEWRITER.JS: rotating welcome messages
const typingElement = document.getElementById("hero-typing");
if (typingElement && typeof Typewriter !== "undefined") {
    typingElement.textContent = "";
    new Typewriter(typingElement, {
        loop: true,
        delay: 65,
        deleteSpeed: 35,
        cursor: "|"
    })
    .typeString("Welcome to Campus Bites!")
    .pauseFor(1800)
    .deleteAll()
    .typeString("Have a Nice Day!")
    .pauseFor(1800)
    .deleteAll()
    .typeString("Good Food, Good Choice!")
    .pauseFor(1800)
    .deleteAll()
    .start();
}

// PARTICLES.JS: animated hero background
const particlesContainer = document.getElementById("particles-js");
if (particlesContainer && typeof particlesJS !== "undefined") {
    particlesJS("particles-js", {
        particles: {
            number: { value: 48, density: { enable: true, value_area: 850 } },
            color: { value: "#ff7733" },
            shape: { type: "circle" },
            opacity: { value: 0.45, random: true },
            size: { value: 3, random: true },
            line_linked: { enable: true, distance: 135, color: "#ff9b63", opacity: 0.28, width: 1 },
            move: { enable: true, speed: 1.6, direction: "none", random: false, straight: false, out_mode: "out", bounce: false }
        },
        interactivity: {
            detect_on: "canvas",
            events: { onhover: { enable: true, mode: "grab" }, onclick: { enable: true, mode: "push" }, resize: true },
            modes: { grab: { distance: 135, line_linked: { opacity: 0.65 } }, push: { particles_nb: 3 } }
        },
        retina_detect: true
    });
}

// VANILLA TILT.JS: subtle 3D effect on food cards
if (typeof VanillaTilt !== "undefined") {
    VanillaTilt.init(document.querySelectorAll(".food-card"), {
        max: 7, speed: 450, glare: true, "max-glare": 0.18, scale: 1.02, gyroscope: false
    });
}


// =============================================
// WT LAB TASK 03 EXTENSION - ALL 15 LIBRARIES
// Each library enhances an actual part of Campus Bites.
// =============================================

// 1. Typewriter.js - rotating welcome heading (already used above in this file).
// 2. Particles.js - interactive particles in the hero background (already initialized above).
// 3. Vanilla Tilt.js - subtle 3D tilt on food cards (already initialized above).

// 4. GSAP - entrance animation for the hero content.
if (window.gsap) {
    gsap.from(".hero-content", { opacity: 0, y: 35, duration: 1, ease: "power2.out", delay: 0.15 });
}

// 5. AOS - reveal menu and cart sections while scrolling.
if (window.AOS) AOS.init({ duration: 700, once: true, offset: 70 });

// 6. ScrollReveal.js - reveal the footer with a gentle upward motion.
if (window.ScrollReveal) ScrollReveal().reveal("#site-footer", { distance: "35px", origin: "bottom", duration: 750, reset: false });

// 7. Lottie Web - small original inline order-success animation.
const animationHost = document.getElementById("order-animation");
if (animationHost && window.lottie) {
    const foodAnimation = {
        v: "5.7.4", fr: 30, ip: 0, op: 60, w: 160, h: 160, nm: "Campus Bites order", ddd: 0, assets: [],
        layers: [{ ddd: 0, ind: 1, ty: 4, nm: "plate", sr: 1, ks: { o: { a: 0, k: 100 }, r: { a: 0, k: 0 }, p: { a: 0, k: [80,80,0] }, a: { a: 0, k: [0,0,0] }, s: { a: 1, k: [{ t: 0, s: [65,65,100], e: [100,100,100], o: { x: .4, y: 0 }, i: { x: .6, y: 1 } }, { t: 30, s: [100,100,100] }] } }, ao: 0, shapes: [{ ty: "el", p: { a: 0, k: [0,0] }, s: { a: 0, k: [105,105] }, nm: "plate" }, { ty: "st", c: { a: 0, k: [1,.48,.2,1] }, o: { a: 0, k: 100 }, w: { a: 0, k: 7 }, lc: 2, lj: 2, nm: "stroke" }, { ty: "tr", p: { a: 0, k: [0,0] }, a: { a: 0, k: [0,0] }, s: { a: 0, k: [100,100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } }], ip: 0, op: 60, st: 0, bm: 0 }]
    };
    lottie.loadAnimation({ container: animationHost, renderer: "svg", loop: true, autoplay: true, animationData: foodAnimation });
}

// 8. Anime.js - animate the cart heading when an item is added.
const originalAddToCart = addToCart;
addToCart = function(item) {
    originalAddToCart(item);
    const cartTitle = document.querySelector(".cart-section h2");
    if (cartTitle && window.anime) anime({ targets: cartTitle, scale: [1, 1.08, 1], duration: 450, easing: "easeOutElastic(1, .6)" });
};

// 9. CountUp.js - count the actual number of menu choices (not fake orders).
if (window.countUp && document.getElementById("menu-count")) {
    const menuCounter = new countUp.CountUp("menu-count", 5, { duration: 1.8 });
    if (!menuCounter.error) menuCounter.start();
}

// 10. Simple Parallax.js - subtle movement on the promo background image.
const promoImage = document.querySelector(".promo-parallax");
if (promoImage && window.simpleParallax) new simpleParallax(promoImage, { scale: 1.25, delay: .5, orientation: "up" });

// 11. Typed.js - rotating tagline, separate from the main Typewriter heading.
const typedTarget = document.getElementById("typed-tagline");
if (typedTarget && window.Typed) {
    typedTarget.textContent = "";
    new Typed(typedTarget, { strings: ["GOOD FOOD. GOOD MOOD. GOOD CAMPUS.", "YOUR BREAK. YOUR FAVOURITES.", "FRESH BITES, HAPPY DAYS."], typeSpeed: 45, backSpeed: 25, backDelay: 1300, loop: true });
}

// 12. Vanta.js - animated waves in the separate campus promo panel.
if (window.VANTA && window.VANTA.WAVES) {
    window.VANTA.WAVES({ el: "#vanta-panel", THREE: window.THREE, color: 0x38251b, shininess: 28, waveHeight: 12, waveSpeed: .65, zoom: .85 });
}

// 13. Rellax.js - floating decorative fries in the promo area.
if (window.Rellax) new Rellax(".rellax", { center: true, round: true });

// 14. Hover.css - hover effects are applied through hvr-grow and hvr-bob classes in HTML.

// 15. Splitting.js - character-level heading animation in the promo panel.
if (window.Splitting) {
    Splitting();
    if (window.gsap) gsap.from("#campus-promo .char", { opacity: 0, y: 18, stagger: .025, duration: .45, ease: "back.out(1.7)", delay: .35 });
}
