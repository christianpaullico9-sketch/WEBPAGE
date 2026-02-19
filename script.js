// script.js
const glowBtn = document.getElementById('glowBtn');
const body = document.body;

glowBtn.addEventListener('click', () => {
    body.classList.toggle('neon-glow');
});
