// script.js
// Simple script for any interactions

// Example: Add click event to buttons
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => {
        alert('Purchase feature coming soon!');
    });
});

// Animated can on scroll
const animatedCan = document.getElementById('animated-can');
const sections = document.querySelectorAll('section');
let currentSection = 0;

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const sectionHeight = window.innerHeight;
    const newSection = Math.floor(scrollY / sectionHeight);

    if (newSection !== currentSection) {
        currentSection = newSection;
        updateCan(currentSection);
    }
});

function updateCan(index) {
    const canLabel = animatedCan.querySelector('.can-label');
    const canSize = animatedCan.querySelector('.can-size');

    // Add rotation
    animatedCan.classList.add('rotate');
    setTimeout(() => {
        animatedCan.classList.remove('rotate');
    }, 1000);

    animatedCan.className = 'can metal-can';

    // Change based on section
    switch (index) {
        case 0: // hero
            canLabel.textContent = 'Basil';
            break;
        case 1: // lemon
            animatedCan.classList.add('lemon-can');
            canLabel.textContent = 'Lemon';
            break;
        case 2: // pineapple
            animatedCan.classList.add('pineapple-can');
            canLabel.textContent = 'Pineapple';
            break;
        case 3: // orange
            animatedCan.classList.add('orange-can');
            canLabel.textContent = 'Orange';
            break;
        case 4: // mango
            animatedCan.classList.add('mango-can');
            canLabel.textContent = 'Mango';
            break;
        default:
            canLabel.textContent = 'Basil';
            break;
    }
}