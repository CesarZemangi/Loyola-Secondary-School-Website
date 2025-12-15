// JavaScript for the school website

// === Sliding Text Animation ===
const slidingText = document.querySelector('.sliding-text');
const texts = ["Welcome to Our School", "Empowering Future Leaders", "Inspiring Excellence"];
let index = 0;

if (slidingText) {
    function changeText() {
        slidingText.textContent = texts[index];
        index = (index + 1) % texts.length;
    }
    changeText(); // Set initial text
    setInterval(changeText, 3000);
}

// === Hamburger Menu Toggle ===
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// === Carousel Functionality ===
const carouselItems = document.querySelectorAll('.carousel-item');
const dots = document.querySelectorAll('.dot');
let currentIndex = 0;

function showSlide(index) {
    if (carouselItems.length && dots.length) {
        carouselItems.forEach((item, i) => {
            item.style.transform = `translateX(${(i - index) * 100}%)`;
            dots[i].classList.remove('active');
        });
        dots[index].classList.add('active');
    }
}

function nextSlide() {
    if (carouselItems.length) {
        currentIndex = (currentIndex + 1) % carouselItems.length;
        showSlide(currentIndex);
    }
}

// Only initialize carousel if elements are present
if (carouselItems.length && dots.length) {
    showSlide(currentIndex);
    setInterval(nextSlide, 5000);
}
