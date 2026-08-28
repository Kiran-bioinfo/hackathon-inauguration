document.addEventListener('DOMContentLoaded', () => {
    const entryBtn = document.getElementById('entryBtn');
    const entryOverlay = document.getElementById('entryOverlay');
    const curtainLeft = document.getElementById('curtainLeft');
    const curtainRight = document.getElementById('curtainRight');
    const welcomeContent = document.getElementById('welcomeContent');

    entryBtn.addEventListener('click', () => {
        // 1. Hide the button
        entryOverlay.classList.add('hidden');

        // 2. Open the red theater curtains
        curtainLeft.classList.add('open');
        curtainRight.classList.add('open');

        // 3. Reveal the content on the projector screen
        welcomeContent.classList.add('show');

        // 4. Start the rose petal rain
        startPetalRain();
    });
});

// Function to create rose petals
function startPetalRain() {
    const container = document.getElementById('petalContainer');
    const petalCountPerSide = 50; // Total 100 petals

    // Fire confetti cannons from both sides
    createCannon(container, petalCountPerSide, 'left');
    createCannon(container, petalCountPerSide, 'right');
}

function createCannon(container, count, side) {
    for (let i = 0; i < count; i++) {
        const petal = document.createElement('div');
        petal.classList.add('petal');
        
        // Position at the bottom corners
        petal.style.bottom = '10%'; // 10% from bottom
        if (side === 'left') {
            petal.style.left = '-5%'; // Slightly off-screen left
        } else {
            petal.style.right = '-5%'; // Slightly off-screen right
        }
        
        // Explosion math
        // tx is positive (right) for left side, negative (left) for right side
        const tx = (side === 'left') 
            ? (Math.random() * 60 + 20) + 'vw' 
            : -(Math.random() * 60 + 20) + 'vw';
            
        // ty is always negative (going up)
        const ty = -(Math.random() * 80 + 40) + 'vh';
        
        const rotation = (Math.random() * 720 - 360) + 'deg'; // Spin wildly
        const scale = Math.random() * 0.6 + 0.6; // Variable sizes
        
        // Set CSS variables for the animation keyframes
        petal.style.setProperty('--tx', tx);
        petal.style.setProperty('--ty', ty);
        petal.style.setProperty('--r', rotation);
        petal.style.setProperty('--s', scale);
        
        const duration = Math.random() * 1.5 + 1.5; // Lasts 1.5s to 3s
        petal.style.animationDuration = `${duration}s`;
        
        // Randomize colors slightly for depth
        const colors = ['#e91e63', '#ff0055', '#cc0000', '#ff1a1a', '#ff4d4d', '#ff9999'];
        petal.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        container.appendChild(petal);
        
        // Remove petal after it finishes animating
        setTimeout(() => {
            petal.remove();
        }, duration * 1000);
    }
}
