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
    });
});
