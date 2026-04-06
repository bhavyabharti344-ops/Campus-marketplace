let index = 0;
let slides = document.querySelector(".slides");

function showSlide() {
    slides.style.transform = `translateX(-${index * 100}%)`;
}

function nextSlide() {
    index++;
    if(index > 2) index = 0;
    showSlide();
}

function prevSlide() {
    index--;
    if(index < 0) index = 2;
    showSlide();
}

// Auto slide
setInterval(() => {
    nextSlide();
}, 3000);
