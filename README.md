# 🐸 Tiny Frog Buddy | Safari Web Extension

**Developed by:** Ekene Cynthia Nwume  
**Tech Stack:** JavaScript (ES6+), CSS3, Safari WebExtension API

## ✨ Overview
Tiny Frog Buddy is a productivity companion designed to humanize the browsing experience. Unlike standard extensions, the Frog Buddy uses real-time DOM monitoring to react to user behavior, providing affirmations and health reminders (hydration, posture, and breaks).

## 🚀 Key Engineering Features
* **Universal Scroll Detection:** Implemented a "Capture Phase" event listener to detect scrolling in complex, nested containers (e.g., ChatGPT, Gemini, Gmail) where standard window listeners fail.
* **Asynchronous State Management:** Utilizes a debounced timer system to manage transitions between "Idle" and "Alert" states, ensuring zero performance lag during heavy scrolling.
* **DOM Mutation Tracking:** Leverages `MutationObserver` to trigger reactions on single-page applications (SPAs) that update content without traditional scroll events.
* **Elegant UI/UX:** Built with a "Soft Mode" aesthetic, featuring CSS cubic-bezier transitions and drop-shadow glows for a non-intrusive, elegant presence.

## 🛠️ Installation (Development Mode)
1. Clone this repository.
2. Open the project in **Xcode**.
3. Build and Run the `TinyFrogBuddy` target.
4. In Safari, navigate to `Settings > Extensions` and enable **Tiny Frog Buddy**.
5. *Note: Ensure 'Allow Unsigned Extensions' is toggled in the Safari Develop menu.*

## 🎨 Visual Identity
The project follows an elegant, bright aesthetic, prioritizing soft pastel colors and smooth animations to reduce digital anxiety.
