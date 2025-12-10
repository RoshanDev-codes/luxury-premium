const enterButton = document.querySelector(".enter-button");
const enterAudio = document.querySelector(".enter-audio");
const bgMusic = document.querySelector(".bg-music");
const musicUI = document.querySelector(".music-ui");
const musicToggle = document.querySelector(".music-toggle");

let isAudioPlaying = false;
let isAudioUnlocked = false;

window.addEventListener("load", () => {
  gsap.to(".loader-bar", {
    scaleX: 1,
    duration: 1.8,
    ease: "power3.out",
    onComplete: () => {
      gsap.to(".loaders", {
        opacity: 0,
        duration: 0.4,
        ease: "power3.out",
        onComplete: () => {
          gsap.to(".enter-button", {
            opacity: 1,
            duration: 0.7,
            ease: "power1.out",
            scale: 1.2,
            onComplete: () => {
              if (enterButton)
                enterButton.classList.remove("pointer-events-none");
            },
          });
        },
      });
    },
  });
});

enterButton.addEventListener("click", () => {
  if (enterAudio) {
    enterAudio.currentTime = 0;
    enterAudio.play().catch((err) => {
      console.log("enter audio play blocked", err);
    });
  }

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
            onComplete: () => {
              isAudioUnlocked = true;

              if (isAudioUnlocked) {
                bgMusic.currentTime = 0;
                bgMusic.play();
                musicUI.classList.add("music-playing");
                musicToggle.textContent = "OFF";
              } else {
                bgMusic.pause();
                musicUI.classList.remove("music-playing");
                musicToggle.textContent = "ON";
              }
            },
          });
        },
      });
    },
  });
});

function toggleMusic() {
  if (bgMusic) {
    bgMusic.currentTime = 0;
    bgMusic.classList.add("music-playing");
    bgMusic.textContent = "OFF";
  } else {
    bgMusic.pause();
    bgMusic.classList.remove("music-playing");
    bgMusic.textContent = "ON";
  }
}

musicToggle.addEventListener("click", () => {
  toggleMusic();
});

musicUI.addEventListener("click", () => {
  toggleMusic();
});
