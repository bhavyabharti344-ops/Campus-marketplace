// ✅ SAFE SLIDER (RUNS ONLY IF ELEMENT EXISTS)
window.addEventListener("DOMContentLoaded", () => {

    const track = document.getElementById('track');
    const slides = document.querySelectorAll('.slide');

    if (track && slides.length > 0) {

        let currentIndex = 0;
        const clonesCount = Math.min(3, slides.length);

        for (let i = 0; i < clonesCount; i++) {
            const clone = slides[i].cloneNode(true);
            track.appendChild(clone);
        }

        setInterval(() => {
            currentIndex++;

            track.style.transition = "transform 0.6s ease-in-out";
            const moveAmount = track.children[currentIndex].offsetLeft;
            track.style.transform = `translateX(-${moveAmount}px)`;

            if (currentIndex >= slides.length) {
                setTimeout(() => {
                    track.style.transition = "none";
                    currentIndex = 0;
                    track.style.transform = `translateX(0px)`;
                }, 600);
            }

        }, 2000);
    }

});


// 🔥 RECENTLY ADDED PRODUCTS
window.addEventListener("DOMContentLoaded", () => {

    const container = document.getElementById("recentProducts");

    if (!container) {
        console.log("recentProducts not found");
        return;
    }

    let products = JSON.parse(localStorage.getItem("products")) || [];

    console.log("Products loaded:", products);

    if (products.length === 0) {
        container.innerHTML = "<p>No items added yet</p>";
        return;
    }

    products = products.reverse().slice(0, 8);

    products.forEach(product => {

        const card = document.createElement("div");
        card.className = "recent-card";

       card.innerHTML = `
    <div class="recent-img-wrapper">
        <img src="${product.image}" alt="${product.name}">
        <span class="recent-badge">New</span>
    </div>

    <div class="recent-info">
        <p class="recent-name">${product.name}</p>
        <p class="recent-price">₹${product.price}</p>
        <p class="recent-meta">${product.category} • ${product.room}</p>
        <p class="recent-seller">By ${product.seller}</p>
          <p class="recent-contact">📞 ${product.contact}</p>
    </div>
`;
        container.appendChild(card);
    });

});



// 🔹 LOAD CART COUNT ON PAGE LOAD
let cartData = JSON.parse(localStorage.getItem("cart") || "[]");
let countEl = document.getElementById("cartCount");
if (countEl) countEl.innerText = cartData.length;


// 🔹 ADD TO CART FUNCTION (AUTO FOR ALL BUTTONS)
document.querySelectorAll(".add-btn").forEach(btn => {
    btn.addEventListener("click", function (e) {
        e.stopPropagation();

        const card = btn.closest(".product-card, .product-card2");

        if (!card) return;

        const nameEl = card.querySelector(".product-name, .brand-name");
        const priceEl = card.querySelector(".price, .discounted-price");

        if (!nameEl || !priceEl) return;

        const name = nameEl.innerText.trim();
        const price = parseInt(priceEl.innerText.replace("₹", "").trim());

        let cart = JSON.parse(localStorage.getItem("cart") || "[]");

        // 🔥 Avoid duplicates (optional but added)
        let existing = cart.find(i => i.name === name);

        if (existing) {
            existing.quantity = (existing.quantity || 1) + 1;
        } else {
            cart.push({ name, price, quantity: 1 });
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        // 🔄 Update cart count
        let count = document.getElementById("cartCount");
        if (count) count.innerText = cart.length;

        alert(name + " added to cart 🛒");
    });
});