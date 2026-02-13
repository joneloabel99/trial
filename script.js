

document.addEventListener('DOMContentLoaded', () => {
    const envelope = document.getElementById('envelope');
    const abbyPic = document.getElementById('abby-pic');
    const abby2Pic = document.getElementById('abby2-pic');

    envelope.addEventListener('click', () => {
        envelope.classList.toggle('open');
        if (envelope.classList.contains('open')) {
            abbyPic.classList.add('abby-visible');
            abby2Pic.classList.add('abby-visible');
        } else {
            abbyPic.classList.remove('abby-visible');
            abby2Pic.classList.remove('abby-visible');
        }
    });

    // Reintroduce Heart animation logic
    let heartInterval;
    function startHeartAnimation() {
        heartInterval = setInterval(createHeart, 600); // Create a new heart every 600ms
    }

    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        document.body.appendChild(heart);

        const size = Math.random() * 20 + 10; // Size between 10px and 30px
        heart.style.width = `${size}px`;
        heart.style.height = `${size}px`;
        heart.style.left = `${Math.random() * 100}vw`;
        heart.style.top = '100vh'; // Start hearts at the bottom of the viewport
        heart.style.animationDuration = `${Math.random() * 4 + 8}s`; // Duration between 8s and 12s
        heart.style.animationDelay = `${Math.random() * 2}s`; // Delay up to 2s
        heart.style.setProperty('--x-end', `${(Math.random() - 0.5) * 200}px`); // Drift left/right

        // Remove heart after animation to prevent DOM bloat
        heart.addEventListener('animationend', () => {
            heart.remove();
        });
    }

    // Big Heart Animation
    let bigHeartInterval;
    function startBigHeartAnimation() {
        bigHeartInterval = setInterval(createBigHeart, 1500); // Create a new big heart every 1500ms
    }

    function createBigHeart() {
        const heart = document.createElement('div');
        heart.classList.add('big-heart');
        document.body.appendChild(heart);

        const size = Math.random() * 50 + 50; // Size between 50px and 100px
        heart.style.width = `${size}px`;
        heart.style.height = `${size}px`;
        heart.style.left = `${Math.random() * 100}vw`;
        heart.style.top = '100vh'; // Start hearts at the bottom of the viewport
        heart.style.animationDuration = `${Math.random() * 5 + 10}s`; // Duration between 10s and 15s
        heart.style.animationDelay = `${Math.random() * 4}s`; // Delay up to 4s
        heart.style.setProperty('--x-end', `${(Math.random() - 0.5) * 300}px`); // Drift left/right

        // Remove heart after animation to prevent DOM bloat
        heart.addEventListener('animationend', () => {
            heart.remove();
        });
    }

    // Start heart animation when the page loads
    startHeartAnimation();
    startBigHeartAnimation();
});
