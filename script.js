/* ========================================
   TO MY FUTURE WIFE - JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ---- Configuration ----
    // EDIT THESE DATES to set your engagement/marriage date
    //const ENGAGEMENT_DATE = new Date('2026-04-17T00:00:00'); // Change to your date
    const MARRIAGE_DATE = new Date('2029-01-15T00:00:00');   // Change to your date

    // Use marriage date for countdown (or engagement date if preferred)
    const TARGET_DATE = MARRIAGE_DATE;

    // ---- Elements ----
    const loadingScreen = document.querySelector('.loading-screen');
    const cursor = document.querySelector('.custom-cursor');
    const cursorDot = document.querySelector('.cursor-dot');
    const progressBar = document.querySelector('.scroll-progress');
    const musicToggle = document.querySelector('.music-toggle');
    const envelopeContainer = document.querySelector('.envelope-container');
    const surpriseBtn = document.querySelector('.surprise-btn');
    const surpriseMessage = document.querySelector('.surprise-message');

    // ---- Loading Screen ----
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 2800);

    // ---- Custom Cursor ----
    if (window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX - 10 + 'px';
            cursor.style.top = e.clientY - 10 + 'px';
            cursorDot.style.left = e.clientX - 3 + 'px';
            cursorDot.style.top = e.clientY - 3 + 'px';
        });

        // Add hover effect to interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .glass-card, .envelope-container, .book-btn, .timeline-content');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
        });
    }

    // ---- Scroll Progress Bar ----
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });

    // ---- Floating Hearts ----
    const heartsContainer = document.querySelector('.floating-hearts-container');
    const heartSymbols = ['❤️', '💖', '💕', '💗', '💝', '🤍', '💓'];

    function createFloatingHeart() {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 1 + 0.8) + 'rem';
        heart.style.animationDuration = (Math.random() * 8 + 8) + 's';
        heart.style.animationDelay = Math.random() * 5 + 's';
        heartsContainer.appendChild(heart);

        // Remove after animation
        setTimeout(() => {
            if (heart.parentNode) heart.remove();
        }, 16000);
    }

    // Create initial hearts
    for (let i = 0; i < 15; i++) {
        setTimeout(createFloatingHeart, i * 300);
    }

    // Continue creating hearts
    setInterval(createFloatingHeart, 2000);

    // ---- Sparkle Particles ----
    const sparkleContainer = document.querySelector('.sparkle-container');

    function createSparkle() {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDuration = (Math.random() * 2 + 2) + 's';
        sparkle.style.animationDelay = Math.random() * 2 + 's';
        sparkleContainer.appendChild(sparkle);

        setTimeout(() => {
            if (sparkle.parentNode) sparkle.remove();
        }, 5000);
    }

    setInterval(createSparkle, 800);

    // ---- Typing Effect ----
    const typingElement = document.querySelector('.typing-text');
    const typingTexts = [
        "We haven't met yet...",
        "We haven't even talked...",
        "Yet Allah has already written our names together.",
        "This is my first little gift for you."
    ];

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 80;

    function typeEffect() {
        const currentText = typingTexts[textIndex];

        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 40;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 80;
        }

        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at end
            if (textIndex === typingTexts.length - 1) {
                // Don't delete the last line
                document.querySelector('.typing-cursor').style.display = 'none';
                return;
            }
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex++;
            typingSpeed = 500;
        }

        setTimeout(typeEffect, typingSpeed);
    }

    // Start typing after loading screen
    setTimeout(typeEffect, 3000);

    // ---- Smooth Scroll for Hero Button ----
    document.querySelector('.hero-btn').addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelector('#story').scrollIntoView({ behavior: 'smooth' });
    });

    // ---- Scroll Reveal Animations ----
    const revealElements = document.querySelectorAll(
        '.section-title, .story-card, .countdown-box, .promise-card, ' +
        '.envelope-container, .reason-card, .timeline-item, .prayer-card, ' +
        '.surprise-btn, .book-container'
    );

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Stagger effect for cards
                if (entry.target.classList.contains('story-card') ||
                    entry.target.classList.contains('promise-card') ||
                    entry.target.classList.contains('reason-card') ||
                    entry.target.classList.contains('countdown-box')) {
                    const siblings = Array.from(entry.target.parentNode.children);
                    const index = siblings.indexOf(entry.target);
                    entry.target.style.transitionDelay = (index * 0.15) + 's';
                }

                // Stagger for timeline
                if (entry.target.classList.contains('timeline-item')) {
                    const siblings = Array.from(entry.target.parentNode.children);
                    const index = siblings.indexOf(entry.target);
                    entry.target.style.transitionDelay = (index * 0.2) + 's';
                }

                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ---- Countdown Timer ----
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = TARGET_DATE - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('countdown-days').textContent = String(days).padStart(2, '0');
        document.getElementById('countdown-hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('countdown-minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('countdown-seconds').textContent = String(seconds).padStart(2, '0');

        // Add pulse animation when seconds change
        const secondsBox = document.getElementById('countdown-seconds').parentElement;
        secondsBox.style.transform = 'scale(1.05)';
        setTimeout(() => {
            secondsBox.style.transform = 'scale(1)';
        }, 200);
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    // ---- Envelope Open Animation ----
    let envelopeOpened = false;

    envelopeContainer.addEventListener('click', () => {
        if (!envelopeOpened) {
            envelopeContainer.classList.add('opened');
            envelopeOpened = true;

            // Create burst of hearts
            for (let i = 0; i < 20; i++) {
                setTimeout(() => {
                    const heart = document.createElement('div');
                    heart.textContent = '❤️';
                    heart.style.position = 'fixed';
                    heart.style.left = '50%';
                    heart.style.top = '50%';
                    heart.style.fontSize = '1.5rem';
                    heart.style.pointerEvents = 'none';
                    heart.style.zIndex = '1000';
                    heart.style.transition = 'all 1.5s ease-out';
                    document.body.appendChild(heart);

                    const angle = (Math.PI * 2 * i) / 20;
                    const distance = 150 + Math.random() * 100;

                    requestAnimationFrame(() => {
                        heart.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`;
                        heart.style.opacity = '0';
                    });

                    setTimeout(() => heart.remove(), 1500);
                }, i * 50);
            }
        }
    });

    // ---- Memory Book ----
    const bookPages = document.querySelectorAll('.book-page');
    const prevBtn = document.getElementById('book-prev');
    const nextBtn = document.getElementById('book-next');
    let currentPage = 0;
    const totalPages = bookPages.length;

    function updateBook() {
        bookPages.forEach((page, index) => {
            if (index < currentPage) {
                page.classList.add('flipped');
                page.style.zIndex = totalPages - index;
            } else {
                page.classList.remove('flipped');
                page.style.zIndex = totalPages - index;
            }
        });

        prevBtn.disabled = currentPage === 0;
        nextBtn.disabled = currentPage === totalPages;
    }

    prevBtn.addEventListener('click', () => {
        if (currentPage > 0) {
            currentPage--;
            updateBook();
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentPage < totalPages) {
            currentPage++;
            updateBook();
        }
    });

    updateBook();

    // ---- Surprise Button ----
    surpriseBtn.addEventListener('click', () => {
        // Show message
        surpriseMessage.classList.add('visible');

        // Create confetti
        createConfetti();

        // Create floating hearts burst
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
                heart.style.position = 'fixed';
                heart.style.left = Math.random() * 100 + '%';
                heart.style.bottom = '-50px';
                heart.style.fontSize = (Math.random() * 2 + 1) + 'rem';
                heart.style.pointerEvents = 'none';
                heart.style.zIndex = '1000';
                heart.style.animation = `floatUp ${Math.random() * 3 + 4}s linear forwards`;
                document.body.appendChild(heart);

                setTimeout(() => heart.remove(), 7000);
            }, i * 100);
        }

        // Hide button after click
        surpriseBtn.style.transform = 'scale(0)';
        surpriseBtn.style.opacity = '0';
        setTimeout(() => {
            surpriseBtn.style.display = 'none';
        }, 500);
    });

    // ---- Confetti System ----
    function createConfetti() {
        const canvas = document.getElementById('confetti-canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const confettiColors = ['#ff8fa3', '#ffb3c1', '#ffd1dc', '#d4af37', '#f0d878', '#e0568a', '#ffeef2'];
        const confettiPieces = [];
        const pieceCount = 150;

        for (let i = 0; i < pieceCount; i++) {
            confettiPieces.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height - canvas.height,
                w: Math.random() * 10 + 5,
                h: Math.random() * 6 + 3,
                color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
                speed: Math.random() * 3 + 2,
                angle: Math.random() * 360,
                spin: Math.random() * 10 - 5,
                opacity: 1
            });
        }

        let animationId;

        function animateConfetti() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            let activePieces = 0;

            confettiPieces.forEach(piece => {
                if (piece.opacity > 0) {
                    activePieces++;
                    piece.y += piece.speed;
                    piece.angle += piece.spin;
                    piece.x += Math.sin(piece.angle * Math.PI / 180) * 2;

                    if (piece.y > canvas.height) {
                        piece.opacity -= 0.02;
                    }

                    ctx.save();
                    ctx.translate(piece.x, piece.y);
                    ctx.rotate(piece.angle * Math.PI / 180);
                    ctx.globalAlpha = piece.opacity;
                    ctx.fillStyle = piece.color;
                    ctx.fillRect(-piece.w / 2, -piece.h / 2, piece.w, piece.h);
                    ctx.restore();
                }
            });

            if (activePieces > 0) {
                animationId = requestAnimationFrame(animateConfetti);
            } else {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
        }

        animateConfetti();

        // Stop after 5 seconds
        setTimeout(() => {
            cancelAnimationFrame(animationId);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }, 5000);
    }

    // ---- Music Toggle (Placeholder) ----
    let isPlaying = false;

    musicToggle.addEventListener('click', () => {
        isPlaying = !isPlaying;
        musicToggle.classList.toggle('playing', isPlaying);
        musicToggle.textContent = isPlaying ? '🔊' : '🔇';

        // NOTE: Add your audio element here
        // const audio = document.getElementById('bg-music');
        // if (isPlaying) audio.play();
        // else audio.pause();
    });

    // ---- Parallax Effect on Hero ----
    const hero = document.querySelector('.hero');

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        if (scrolled < window.innerHeight) {
            hero.style.backgroundPositionY = (scrolled * 0.3) + 'px';
        }
    });

    // ---- Mouse Glow Effect ----
    if (window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            const glow = document.querySelector('.mouse-glow');
            if (!glow) {
                const newGlow = document.createElement('div');
                newGlow.className = 'mouse-glow';
                newGlow.style.cssText = `
                    position: fixed;
                    width: 300px;
                    height: 300px;
                    background: radial-gradient(circle, rgba(255,179,193,0.15) 0%, transparent 70%);
                    pointer-events: none;
                    z-index: 0;
                    transform: translate(-50%, -50%);
                    transition: left 0.3s ease, top 0.3s ease;
                `;
                document.body.appendChild(newGlow);
            }

            const glowEl = document.querySelector('.mouse-glow');
            glowEl.style.left = e.clientX + 'px';
            glowEl.style.top = e.clientY + 'px';
        });
    }

    // ---- Ripple Effect on Click ----
    document.addEventListener('click', (e) => {
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: fixed;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            width: 0;
            height: 0;
            border: 2px solid rgba(255, 143, 163, 0.5);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9997;
            transform: translate(-50%, -50%);
        `;
        document.body.appendChild(ripple);

        ripple.animate([
            { width: '0px', height: '0px', opacity: 1 },
            { width: '100px', height: '100px', opacity: 0 }
        ], {
            duration: 600,
            easing: 'ease-out'
        }).onfinish = () => ripple.remove();
    });

    // ---- Resize Handler ----
    window.addEventListener('resize', () => {
        const canvas = document.getElementById('confetti-canvas');
        if (canvas) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
    });

    // ---- Console Love Message ----
    console.log('%c❤️ To My Future Wife ❤️', 'font-size: 24px; color: #e0568a; font-weight: bold;');
    console.log('%cThis website was built with love, patience, and endless duas.', 'font-size: 14px; color: #6b4e4e;');
    console.log('%cMay Allah bless our union. Ameen.', 'font-size: 14px; color: #d4af37; font-style: italic;');
});