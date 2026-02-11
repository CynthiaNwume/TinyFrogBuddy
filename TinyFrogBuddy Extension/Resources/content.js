/**
 * PROJECT: Tiny Frog Buddy (PIPPIN)
 * Features: Time-awareness, Multi-category Brain, Mutation Observation, Health Reminders
 * * NOTE: This script is wrapped in a block to prevent duplicate variable declarations
 * when the extension is reloaded or the page is refreshed.
 */

{
    // ==========================================
    // 1. CONFIGURATION & ASSETS
    // ==========================================
    const idleUrl = browser.runtime.getURL("images/frog-idle.png");
    const alertUrl = browser.runtime.getURL("images/frog-alert.png");

    // Preload the Alert image to ensure the swap is instantaneous
    const preloader = new Image();
    preloader.src = alertUrl;

    let siteStartTime = Date.now();
    let wakeTimer;

    // ==========================================
    // 2. DOM ELEMENT CREATION
    // ==========================================
    const frogContainer = document.createElement('div');
    frogContainer.id = 'frog-buddy-container';
    
    const bubble = document.createElement('div');
    bubble.id = 'frog-speech-bubble';
    
    const frogImg = document.createElement('img');
    frogImg.id = 'frog-image';
    frogImg.src = idleUrl;

    frogContainer.appendChild(bubble);
    frogContainer.appendChild(frogImg);
    document.body.appendChild(frogContainer);

    // ==========================================
    // 3. PIPPIN'S ENHANCED BRAIN (Word Banks)
    // ==========================================

    /**
     * Triggers the speech bubble animation and text
     * @param {string} text - The message to display
     */
    const speak = (text) => {
        bubble.innerText = text;
        bubble.classList.add('show');
        
        // Let the bubble sit for 6 seconds so it's readable
        setTimeout(() => {
            bubble.classList.remove('show');
        }, 6000);
    };

    const affirmations = [
        "You're doing amazing, Ekene!",
        "Your code is looking sharp! ✨",
        "Keep going, you've got this!",
        "You're a CSS Queen! 👑",
        "Beauty, brains, and great code. 🎀",
        "Pippin is proud of you! 🐸",
        "You're building something great today.",
        "Don't forget: you're highly capable.",
        "Your potential is infinite, Ekene.",
        "Focus on one thing at a time. You're doing great!",
        "Success looks good on you. 🎀",
        "Your hard work is going to pay off."
    ];

    const healthReminders = [
        "Time for a water break! 💧",
        "Stand up and stretch, girl! 🌸",
        "Look away from the screen for 20 seconds! 👀",
        "Fix your posture! Pippin is watching. 🧐",
        "Take a deep breath. Inhale... Exhale...",
        "Rest your eyes. The screen will be there when you get back.",
        "Hydrate or diedrate! Just kidding, but go drink water. 💧"
    ];

    const idleThoughts = [
        "Is it just me, or is this website a bit much? 🐸",
        "I love the vibes of your MacBook Air. So cozy.",
        "Just hanging out, watching you be a boss. 🎀",
        "Ribbit! (That means 'nice work' in frog).",
        "Should we go to a Ghibli-themed cafe later? ☕",
        "I like your style today. Very elegant. ✨"
    ];

    // ==========================================
    // 4. TIME-AWARE LOGIC
    // ==========================================
    
    /**
     * Determines the greeting based on the current hour of the day
     * @returns {string} - A time-specific greeting
     */
    const checkTimeAndGreet = () => {
        const hour = new Date().getHours();
        
        if (hour >= 5 && hour < 11) {
            return "Good morning, Ekene! Did you have breakfast yet? 🍳";
        } else if (hour >= 11 && hour < 14) {
            return "It's lunch time! Don't work through your meal. 🥗";
        } else if (hour >= 14 && hour < 17) {
            return "Afternoon slump? Grab a tea and keep pushing! 🍵";
        } else if (hour >= 17 && hour < 20) {
            return "Evening is here! Time to think about dinner. 🍝";
        } else if (hour >= 20 || hour < 5) {
            return "Working late? Don't forget to sleep soon! 🌙";
        }
        return "Hi Ekene! Pippin is here.";
    };

    // ==========================================
    // 5. INTERACTION & MUTATION LOGIC
    // ==========================================

    /**
     * Handles the transition between Idle and Alert states
     */
    const wakeFrog = () => {
        frogImg.src = alertUrl;
        frogImg.classList.add('frog-glow');
        frogContainer.style.transform = "scale(1.2) translateY(-10px)";

        window.clearTimeout(wakeTimer);
        
        wakeTimer = setTimeout(() => {
            frogImg.src = idleUrl;
            frogImg.classList.remove('frog-glow');
            frogContainer.style.transform = "scale(1) translateY(0)";
        }, 400);
    };

    // Listen for scrolling anywhere on the page (Capture phase)
    document.addEventListener('scroll', wakeFrog, true);

    // Watch for dynamic page changes (for SPAs like ChatGPT/Gemini)
    const observer = new MutationObserver((mutations) => {
        if (mutations.length > 10) {
            wakeFrog();
        }
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

    // ==========================================
    // 6. AUTOMATION & GREETINGS
    // ==========================================

    // Initial greeting when a new page loads
    setTimeout(() => {
        speak(checkTimeAndGreet());
    }, 1500);

    // The 10-Minute Loop: Randomly picks a category to stay fresh
    setInterval(() => {
        const categories = [affirmations, healthReminders, idleThoughts];
        const selectedCategory = categories[Math.floor(Math.random() * categories.length)];
        const randomMessage = selectedCategory[Math.floor(Math.random() * selectedCategory.length)];
        speak(randomMessage);
    }, 600000);

    // Specific Health/Work nudges based on session length
    setInterval(() => {
        let minutesActive = Math.floor((Date.now() - siteStartTime) / 60000);
        
        if (minutesActive === 30) {
            speak("You've been on this tab for 30 mins. Take a screen break! ☕");
        } else if (minutesActive === 60) {
            speak("One hour mark! Stand up and move your body. 🌸");
        }
    }, 60000);

    console.log("🐸 Pippin (Frog Buddy) v1.1 is now active and watching over you!");
}
