// Grab important DOM elements
const enterButton = document.querySelector(".enter-button");
const enterAudio = document.querySelector(".enter-audio");
const bgMusic = document.querySelector(".bg-music");
const musicUI = document.querySelector(".music-ui"); // visualizer wrapper

// State flags
let isAudioPlaying = false; // is bg music currently playing?
let isAudioUnlocked = false; // has user interacted (so browser allows play)?

// =======================
// Loader → Enter button
// =======================

window.addEventListener("load", () => {
  gsap.to(".loader-bar", {
    scaleX: 1,
    duration: 1.8,
    ease: "power3.out",
    onComplete: () => {
      // fade out "Loading" text + bar
      gsap.to(".loaders", {
        opacity: 0,
        duration: 0.4,
        ease: "power3.out",
        onComplete: () => {
          // show Enter button
          gsap.to(".enter-button", {
            opacity: 1,
            duration: 0.7,
            ease: "power1.out",
            scale: 1.2,
            onComplete: () => {
              // make button clickable after animation
              if (enterButton) {
                enterButton.classList.remove("pointer-events-none");
              }
            },
          });
        },
      });
    },
  });
});

// =======================
// Enter click
// 1) play enter sound
// 2) hide loader, show wrapper
// 3) start bg music + visualizer
// =======================

enterButton.addEventListener("click", () => {
  // small click sfx
  if (enterAudio) {
    enterAudio.currentTime = 0;
    enterAudio.play().catch((err) => {
      console.log("enter audio play blocked", err);
    });
  }

  // fade out button, then slide loader, then show main wrapper
  gsap.to(enterButton, {
    opacity: 0,
    duration: 0.3,
    ease: "power1.out",
    onComplete: () => {
      gsap.to(".loader", {
        yPercent: -100,
        duration: 1,
        ease: "power2.out",
        onComplete: () => {
          gsap.to(".wrapper", {
            opacity: 1,
            duration: 0.5,
            ease: "power1.inOut",
            onComplete: async () => {
              // now page is visible, unlock and start bg music once
              isAudioUnlocked = true;

              if (bgMusic && isAudioUnlocked) {
                try {
                  bgMusic.currentTime = 0;
                  await bgMusic.play();
                  isAudioPlaying = true;

                  // turn on visualizer animation
                  musicUI.classList.add("music-playing");
                } catch (err) {
                  console.warn("bg music blocked", err);
                  isAudioPlaying = false;
                }
              }
            },
          });
        },
      });
    },
  });
});

// =======================
// Visualizer click toggle
// clicking the bars will
// play/pause bg music
// =======================

function toggleMusic() {
  // safety: if audio element missing or never unlocked, do nothing
  if (!bgMusic || !isAudioUnlocked) return;

  if (isAudioPlaying) {
    // turn OFF
    bgMusic.pause();
    isAudioPlaying = false;
    musicUI.classList.remove("music-playing"); // stop bar animation (CSS)
  } else {
    // turn ON
    bgMusic.currentTime = 0;
    bgMusic.play().catch(() => {});
    isAudioPlaying = true;
    musicUI.classList.add("music-playing");
  }
}

// click anywhere on the visualizer to toggle
musicUI.addEventListener("click", () => {
  toggleMusic();
});

// =======================
// Card hover / tap sound
// =======================

// audio for card interactions
const cardHoverAudio = document.querySelector(".card-hover-audio");
// all cards (wrapper has .group)
const cards = document.querySelectorAll(".group");

// play hover/tap sound safely
function playCardSound() {
  if (!cardHoverAudio || !isAudioUnlocked) return;
  cardHoverAudio.currentTime = 0;
  cardHoverAudio.play().catch(() => {});
}

// stop sound (for desktop mouseleave)
function stopCardSound() {
  if (!cardHoverAudio) return;
  cardHoverAudio.pause();
  cardHoverAudio.currentTime = 0;
}

// desktop has real hover
const hasHover = window.matchMedia("(hover: hover)").matches;

cards.forEach((card) => {
  if (hasHover) {
    // DESKTOP: hover in/out
    card.addEventListener("mouseenter", playCardSound);
    card.addEventListener("mouseleave", stopCardSound);
  } else {
    // MOBILE: tap to toggle overlay + play sound
    card.addEventListener("click", () => {
      // toggle class for visual state (you can style .tapped in CSS)
      card.classList.toggle("tapped");
      playCardSound();
    });
  }
});
