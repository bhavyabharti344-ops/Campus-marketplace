// let index = 0;
// let slides = document.getElementById("slides");
// const totalSlides = 3;

// function showSlide() {
//     slides.style.transform = `translateX(-${index * 100}%)`;
// }

// function nextSlide() {
//     index++;
//     if(index >= totalSlides) {
//         index = 0;
//     }
//     showSlide();
// }

// function prevSlide() {
//     index--;
//     if(index < 0) {
//         index = totalSlides - 1;
//     }
//     showSlide();
// }

// setInterval(nextSlide, 3000);

// const tabs = document.querySelectorAll(".category-tab");

// tabs.forEach(tab => {
//     tab.addEventListener("click", () => {
//         tabs.forEach(t => t.classList.remove("active"));
//         tab.classList.add("active");
//     });
// });










const track = document.getElementById('track');
const slides = document.querySelectorAll('.slide');
let currentIndex = 0;

function startSlider() {
    setInterval(() => {
        currentIndex++;

        // Agar saari images khatam ho jayein, toh wapas 0 par
        if (currentIndex >= slides.length) {
            currentIndex = 0;
        }

        // offsetLeft se har image ki exact position milti hai
        const moveAmount = slides[currentIndex].offsetLeft;
        
        track.style.transform = `translateX(-${moveAmount}px)`;
    }, 3000); // 3 second ka wait
}

// Start the slider
startSlider();