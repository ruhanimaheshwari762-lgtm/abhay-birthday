document.addEventListener("DOMContentLoaded", function() {
    
    // --- VARIABLES ---
    const timerElement = document.getElementById("timer");
    const instructionText = document.getElementById("instruction-text");
    const flame = document.getElementById("flame");
    const introScreen = document.getElementById("intro-screen");
    const mainContent = document.getElementById("main-content");
    const videoSection = document.getElementById("video-section");
    const candleElement = document.querySelector('.candle');
    const bgMusic = document.getElementById("bg-music");
    const toVideoBtn = document.getElementById("to-video-btn");
    const backToMainBtn = document.getElementById("back-to-main");
    const birthdayVideo = document.querySelector('video'); // Select the video player
    
    // --- JAR VARIABLES ---
    const glassJar = document.getElementById("glass-jar");
    const noteModal = document.getElementById("note-modal");
    const noteText = document.getElementById("note-text");
    const closeModal = document.getElementById("close-modal");
    
    // CUSTOM MESSAGES FOR JAR
    const jarMessages = [
        "You have the cutest smile Abhay! 😊",
        "I'm so lucky to have you 💚",
        "Can't wait for our next date! 🍕",
        "You make every day better ✨",
        "Happy Birthday my favorite human! 🎂",
        "I love you more than words can say 🐢",
        "You are my safe place 🏠",
        "Forever yours 🌿"
    ];
    let messageIndex = 0;

    // --- NEW: MUSIC CONTROL LOGIC ---
    if (birthdayVideo && bgMusic) {
        // When video starts playing, PAUSE the music
        birthdayVideo.addEventListener('play', function() {
            bgMusic.pause();
        });

        // When video is paused or ends, RESUME the music
        birthdayVideo.addEventListener('pause', function() {
            bgMusic.play().catch(e => console.log("Audio resume blocked"));
        });
        
        birthdayVideo.addEventListener('ended', function() {
            bgMusic.play().catch(e => console.log("Audio resume blocked"));
        });
    }

    // --- EFFECT FUNCTIONS ---
    function createSmoke() {
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const smoke = document.createElement('div');
                smoke.classList.add('smoke');
                const randomX = (Math.random() - 0.5) * 20;
                smoke.style.transform = `translateX(${randomX}px)`;
                if (candleElement) candleElement.appendChild(smoke);
                setTimeout(() => smoke.remove(), 1500);
            }, i * 50); 
        }
    }

    function createBubble() {
        if (introScreen.style.display !== 'none') return;
        
        const particlesContainer = document.querySelector('.particles-container');
        if (!particlesContainer) return;

        const bubble = document.createElement('div');
        bubble.classList.add('bubble');
        const size = Math.random() * 25 + 10;
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${Math.random() * 95}%`;
        const duration = Math.random() * 7 + 8;
        bubble.style.setProperty('--rise-time', `${duration}s`);
        
        particlesContainer.appendChild(bubble);
        setTimeout(() => bubble.remove(), duration * 1000);
    }

    function startScrollObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target); 
                }
            });
        }, { threshold: 0.1 });

        const animatedElements = document.querySelectorAll('.animate-on-scroll');
        animatedElements.forEach(el => observer.observe(el));
    }

    // --- FALLING CONFETTI FROM TOP ---
    function createFallingConfetti() {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti-piece');

        // Random Properties
        const colors = ['#ffeb3b', '#ffcdd2', '#b3e5fc', '#c8e6c9', '#fff9c4', '#f48fb1'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        const randomLeft = Math.random() * 100 + 'vw';
        const randomSize = Math.random() * 10 + 5 + 'px'; // 5px to 15px
        const randomDuration = Math.random() * 3 + 4 + 's'; // 4s to 7s fall time
        const randomDelay = Math.random() * 2 + 's'; // Start at different times

        // Apply styles
        confetti.style.backgroundColor = randomColor;
        confetti.style.left = randomLeft;
        confetti.style.width = randomSize;
        confetti.style.height = randomSize;
        confetti.style.animation = `fallDown ${randomDuration} linear ${randomDelay} forwards`;

        // Add different shapes randomly (square vs circle)
        if (Math.random() > 0.5) {
                confetti.style.borderRadius = '50%';
        }

        document.body.appendChild(confetti);

        // Cleanup
        const cleanupTime = (parseFloat(randomDuration) + parseFloat(randomDelay)) * 1000 + 500;
        setTimeout(() => {
            confetti.remove();
        }, cleanupTime);
    }

    // --- BUTTON LOGIC ---
    if (toVideoBtn) {
        toVideoBtn.addEventListener("click", function() {
            mainContent.style.display = "none";
            videoSection.classList.remove("hidden");
            videoSection.classList.add("visible-section");
        });
    }

    if (backToMainBtn) {
        backToMainBtn.addEventListener("click", function() {
            // Pause video if going back
            if (birthdayVideo) birthdayVideo.pause();
            
            videoSection.classList.remove("visible-section");
            videoSection.classList.add("hidden");
            mainContent.style.display = "block";
        });
    }

    // --- JAR ANIMATION FUNCTIONS ---
    function createBurst(x, y) {
        const colors = ['#a5d6a7', '#fff9c4', '#f48fb1', '#81d4fa'];
        const shapes = ['💚', '✨', '🍂', '🌸']; 
        
        for (let i = 0; i < 15; i++) { 
            const particle = document.createElement('div');
            particle.classList.add('burst-particle');
            
            particle.innerText = shapes[Math.floor(Math.random() * shapes.length)];
            particle.style.fontSize = Math.random() * 10 + 15 + 'px';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            
            const tx = (Math.random() - 0.5) * 200; 
            const ty = (Math.random() - 0.5) * 200; 
            const rot = Math.random() * 360;
            
            particle.style.setProperty('--tx', `${tx}px`);
            particle.style.setProperty('--ty', `${ty}px`);
            particle.style.setProperty('--rot', `${rot}deg`);
            
            document.body.appendChild(particle);
            setTimeout(() => particle.remove(), 1000);
        }
    }

    // --- JAR INTERACTION LOGIC ---
    if (glassJar) {
        glassJar.addEventListener("click", function(e) {
            if (noteModal.classList.contains("show")) return;

            const rect = glassJar.getBoundingClientRect();
            const startX = rect.left + rect.width / 2;
            const startY = rect.top + rect.height / 2;

            // 1. Trigger Confetti Burst
            createBurst(startX, startY);

            // 2. Create Flying Chit Element
            const flyingChit = document.createElement("div");
            flyingChit.classList.add("flying-chit");
            flyingChit.style.left = `${startX}px`;
            flyingChit.style.top = `${startY}px`;
            document.body.appendChild(flyingChit);

            // 3. Wait for animation then show modal
            setTimeout(() => {
                flyingChit.remove();
                
                noteText.textContent = jarMessages[messageIndex];
                
                noteModal.classList.add("show");
                
                messageIndex = (messageIndex + 1) % jarMessages.length;
            }, 600); 
        });
    }

    if (closeModal) {
        closeModal.addEventListener("click", function() {
            noteModal.classList.remove("show");
        });
    }

    window.addEventListener("click", function(e) {
        if (e.target === noteModal) {
            noteModal.classList.remove("show");
        }
    });

    // --- MAIN CANDLE SEQUENCE ---
    if (timerElement) {
        let timeLeft = 5;
        const countdown = setInterval(() => {
            timeLeft--;
            timerElement.textContent = timeLeft;
            
            if (timeLeft === 2) instructionText.textContent = "Get ready to blow...";
            
            if (timeLeft <= 0) {
                clearInterval(countdown);
                timerElement.style.display = "none";
                instructionText.textContent = "Blow!";
                
                setTimeout(() => {
                    if (flame) flame.classList.add("out");
                    createSmoke();

                    setTimeout(() => {
                        if (introScreen) introScreen.style.opacity = "0";
                        setTimeout(() => {
                            if (introScreen) introScreen.style.display = "none";
                            
                            if (mainContent) {
                                mainContent.classList.remove("hidden");
                                mainContent.classList.add("visible-section");
                            }
                            
                            // PLAY MUSIC INITIALLY
                            if (bgMusic) {
                                bgMusic.volume = 0.5; 
                                bgMusic.play().catch(e => console.log("Music blocked until click"));
                            }
                            // Fallback
                            document.body.addEventListener('click', function() {
                                if (bgMusic.paused && birthdayVideo.paused) {
                                    bgMusic.play();
                                }
                            }, { once: true });

                            startScrollObserver();
                            setInterval(createBubble, 400);

                            // START FALLING CONFETTI FROM TOP
                            setInterval(createFallingConfetti, 300); // Create a new piece every 300ms
                            
                        }, 1000); 
                    }, 1500); 
                }, 800); 
            }
        }, 1000);
    }
});