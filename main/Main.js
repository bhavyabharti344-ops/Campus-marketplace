const track = document.getElementById('track');
const slides = Array.from(document.querySelectorAll('.slide'));
let currentIndex = 0;

// 1. Pehli kuch slides ko copy karke last mein lagao (Seamless loop ke liye)
const clonesCount = 3; // Jitni images ek baar mein dikhti hain
for (let i = 0; i < clonesCount; i++) {
    const clone = slides[i].cloneNode(true);
    track.appendChild(clone);
}

function startSlider() {
    setInterval(() => {
        currentIndex++;
        
        // Transition enable rakhein
        track.style.transition = "transform 0.6s ease-in-out";
        const moveAmount = track.children[currentIndex].offsetLeft;
        track.style.transform = `translateX(-${moveAmount}px)`;

        // 2. Jab hum clone par pahunch jayein
        if (currentIndex >= slides.length) {
            setTimeout(() => {
                // Bina animation ke wapas 0 par jump karein
                track.style.transition = "none";
                currentIndex = 0;
                track.style.transform = `translateX(0px)`;
            }, 600); // Ye time transition speed (0.6s) ke barabar hona chahiye
        }
    }, 2000); // 2 second ka gap
}

startSlider();
