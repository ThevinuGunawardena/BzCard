const card = document.querySelector('.card');
const frontArrow = document.querySelector('.front-arrow');
const backArrow = document.querySelector('.back-arrow');

// On clicking the front arrow, flip the card to the back
frontArrow.addEventListener('click', () => {
    card.style.transform = 'rotateY(180deg)';
});

// On clicking the back arrow, flip the card to the front
backArrow.addEventListener('click', () => {
    card.style.transform = 'rotateY(0deg)';
});
