
/**
 * TINY FROG BUDDY - CORE LOGIC
 * Features: Scroll detection, Mutation observation, Speech Bubble system,
 * Soft Glow effects, and Health Reminders.
 */

{
    // ==========================================
    // 1. ASSET & STATE CONFIGURATION
    // ==========================================
    const idleUrl = browser.runtime.getURL("images/frog-idle.png");
    const alertUrl = browser.runtime.getURL("images/frog-alert.png");

    // Preload the Alert image to prevent a "flicker" during the first scroll
    const preloader = new Image();
    preloader.src = alertUrl;

    // Track when the user started on this specific page
    let siteStartTime = Date.now();
    let wakeTimer;

    // ==========================================
    // 2. DOM ELEMENT CREATION
    // ==========================================
    
    // Main Container
    const frogContainer = document.createElement('div');
    frogContainer.id = 'frog-buddy-container';
    
    // Speech Bubble Element
    const bubble = document.createElement('div');
    bubble.id = 'frog-speech-bubble';
    
    // Frog Image Element
    const frogImg = document.createElement('img');
    frogImg.id = 'frog-image';
    frogImg.src = idleUrl; // Set initial state to idle

    // Assemble the components
    frogContainer.appendChild(bubble);
    frogContainer.appendChild(frogImg);
    document.body.appendChild(frogContainer);

    // ==========================================
    // 3. THE SPEECH SYSTEM (BRAIN)
    // ==========================================

    /**
     * Shows a message in the bubble and handles the animation
     * @param {string} text - The message the frog will say
     */
    const speak = (text) => {
        bubble.innerText = text;
        bubble.classList.add('show');
        
        // Hide the bubble after 5 seconds
        setTimeout(() => {
            bubble.classList.remove('show');
        }, 5000);
    };

    // Lists of things the frog can say
    const affirmations = [
        "You're doing amazing, Ekene!",
        "Your code is looking sharp! ✨",
        "Keep going, you've got this!",
        "You're a CSS Queen! 👑",
        "Beauty and Brains! 🎀"
    ];

    const healthReminders = [
        "Time for a water break! 💧",
        "Stand up and stretch, girl! 🌸",
        "Look away from the screen for 20 seconds! 👀"
    ];

    // ==========================================
    // 4. INTERACTION & ANIMATION LOGIC
    // ==========================================

    /**
     * Wakes the frog up, adds the pink glow, and handles the reset timer
     */
    const wakeFrog = () => {
        // Change image and add the 'Soft Glow' CSS class
        frogImg.src = alertUrl;
        frogImg.classList.add('frog-glow');
        
        // Apply the 'wake up' bounce animation
        frogContainer.style.transform = "scale(1.2) translateY(-10px)";

        // Clear any existing timer so the frog doesn't "sleep" mid-scroll
        window.clearTimeout(wakeTimer);

        // Set a timer to return the frog to the idle state after 400ms
        wakeTimer = setTimeout(() => {
            frogImg.src = idleUrl;
            frogImg.classList.remove('frog-glow');
            frogContainer.style.transform = "scale(1) translateY(0)";
        }, 400);
    };

    // ==========================================
    // 5. EVENT LISTENERS & OBSERVERS
    // ==========================================

    // Listen for standard scrolling (Capture phase 'true' for complex apps)
    document.addEventListener('scroll', wakeFrog, true);

    // Observe changes in the page (Crucial for Google Docs, ChatGPT, and Gemini)
    const observer = new MutationObserver((mutations) => {
        // Only wake up if significant changes happen (prevents over-activity)
        if (mutations.length > 5) {
            wakeFrog();
        }
    });

    // Start watching the body for added/removed elements (like chat messages)
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

    // ==========================================
    // 6. TIMERS & AUTOMATION
    // ==========================================

    // A. Greeting - Say hi 1 second after page load
    setTimeout(() => {
        speak("Hi Ekene! Ready to be productive? 🐸");
    }, 1000);

    // B. 10-Minute Health & Affirmation Loop
    setInterval(() => {
        const combinedPool = [...affirmations, ...healthReminders];
        const randomMessage = combinedPool[Math.floor(Math.random() * combinedPool.length)];
        speak(randomMessage);
    }, 600000); // 600,000ms = 10 Minutes

    // C. Long-Work Detection (Checks every minute)
    setInterval(() => {
        let minutesActive = Math.floor((Date.now() - siteStartTime) / 60000);
        
        // Gentle nudge if you've been on the same page for 30 minutes
        if (minutesActive === 30) {
            speak("You've been working hard for 30 mins. Coffee break? ☕");
        }
    }, 60000);

    console.log("🐸 Universal Frog Buddy with Brain v1.0 is active!");
}
