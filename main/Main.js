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