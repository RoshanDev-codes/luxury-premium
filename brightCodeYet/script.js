const enterButton = document.querySelector(".enter-button");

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
          });
        },
      });
    },
  });
});
