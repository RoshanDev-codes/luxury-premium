const enterButton = document.querySelector(".enter-button");
const enterAudio = document.querySelector(".enter-audio");
const bgMusic = document.querySelector(".bg-music");
const musicUI = document.querySelector(".music-ui");
const musicToggle = document.querySelector(".music-toggle");

let bgMusicUnlocked = false;
let bgMusicOn = true;

window.addEventListener("load", () => {
  gsap.to(".loader-bar", {
    scaleX: 1,
    duration: 1.6,
    ease: "power2.out",
    onComplete: () => {
      gsap.to(".loaders", {
        opacity: 0,
        duration: 0.3,
        ease: "power2.out",
      });

      gsap.to(".enter-button", {
        opacity: 1,
        duration: 1.5,
        ease: "power3.inOut",
      });
    },
  });
});

// Enter click slider loaded away and content shown

enterButton.addEventListener("click", () => {
  if (enterAudio) {
    enterAudio.currentTime = 0;
    enterAudio.play().catch((err) => {
      console.log("sound play blocked", err);
    });
  }

  gsap.to(".loader", {
    yPercent: -100,
    duration: 1,
    ease: "power3.inOut",
  });

  gsap.to(".content-wrapper", {
    opacity: 1,
    delay: 0.3,
    duration: 2,
    ease: "power3.inOut",
  });
});

// after your window.load loader-bar animation & enter button reveal code…

// Enter click: show music UI and unlock music
enterButton.addEventListener("click", async () => {
  // show visualizer UI
  musicUI.classList.remove("opacity-0", "pointer-events-none");

  // unlock and start background music once
  if (!bgMusicUnlocked && bgMusic) {
    try {
      bgMusic.currentTime = 0;
      await bgMusic.play();
      bgMusicUnlocked = true;
      bgMusicOn = true;
      musicUI.classList.add("music-playing");
      musicToggle.textContent = "OFF";
    } catch (err) {
      console.warn("BG music blocked:", err);
      bgMusicOn = false;
      musicToggle.textContent = "ON";
    }
  }
});

// shared toggle function
function toggleMusic() {
  if (!bgMusic) return;

  bgMusicOn = !bgMusicOn;

  if (bgMusicOn) {
    bgMusic.currentTime = 0;
    bgMusic.play().catch(() => {});
    musicUI.classList.add("music-playing");
    musicToggle.textContent = "OFF";
  } else {
    bgMusic.pause();
    musicUI.classList.remove("music-playing");
    musicToggle.textContent = "ON";
  }
}

// click on the ON/OFF text
musicToggle.addEventListener("click", (e) => {
  e.stopPropagation(); // prevent bubbling to musicUI
  toggleMusic();
});

// click anywhere on the visualizer (bars + area)
musicUI.addEventListener("click", () => {
  toggleMusic();
});
