let index = 0;
let slides = document.getElementById("slides");
const totalSlides = 3;

function showSlide() {
    slides.style.transform = `translateX(-${index * 100}%)`;
}

function nextSlide() {
    index++;
    if(index >= totalSlides) {
        index = 0;
    }
    showSlide();
}

function prevSlide() {
    index--;
    if(index < 0) {
        index = totalSlides - 1;
    }
    showSlide();
}

// Auto slide
setInterval(nextSlide, 3000);

const tabs = document.querySelectorAll(".category-tab");

tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        // optional highlight effect
        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
    });
});
