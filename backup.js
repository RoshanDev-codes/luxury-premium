const slideData = [
  {
    title: "Wind Stance",
    image: "./images/slide-1-new.jpg",
  },
  {
    title: "Light Tension",
    image: "./images/slide-2-new.jpg",
  },
  {
    title: "The Journey",
    image: "./images/golu-2-new.jpg",
  },
  {
    title: "Itachi",
    image: "./images/itachi-1-new.jpg",
  },
  {
    title: "Soft Dusk",
    image: "./images/slide-5-new.jpg",
  },
];

const containery = document.querySelector(".containery");
const slider = document.querySelector(".slider");

let frontSlideIndex = 0;
let isSlideAnimating = false;

function init() {
  slideData.forEach((data, index) => {
    const slides = document.createElement("div");
    slides.className =
      "slide absolute h-[400px] w-1/2 max-sm:w-[70%] top-[45%] left-1/2 -translate-y-1/2 -translate-x-1/2";
    slides.innerHTML = `<img
            src="${data.image}"
            alt="${data.title}"
            class="absolute top-0 left-0 size-full object-cover"
          />

          <div class="relative z-10 size-full flex items-center justify-center">
            <h1
              class="tracking-wider slide-title translate-y-4 xl:text-[4rem] max-xl:text-[3rem] max-md:text-[2rem] text-base-100"
            >
            ${data.title}
            </h1>
          </div>`;

    slider.appendChild(slides);
  });

  let slides = document.querySelectorAll(".slide");

  slides.forEach((slide, index) => {
    gsap.set(slide, {
      y: -12 + 12 * index + "%",
      z: 12 * index,
      opacity: 1,
    });

    let title = slide.querySelectorAll(".slide-title");
    new SplitText(title, {
      type: "words",
      mask: "words",
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  init();

  let slides = document.querySelectorAll(".slide");

  console.log("slides created", slides.length);
});

let isWheelActive = false;
let wheelAccumulator = 30;
let wheelThreShold = 0;

containery.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();

    if (isSlideAnimating) return;

    wheelAccumulator += Math.floor(Math.abs(e.deltaY));

    if (wheelAccumulator > wheelThreShold) {
      isWheelActive = true;
      wheelAccumulator = 0;

      const direction = e.deltaY > 0 ? "down" : "up";
      handleSlideChange(direction);
    }

    setTimeout(() => {
      isWheelActive = false;
    }, 1200);
  },
  {
    passive: false,
  }
);

function handleSlideChange(direction) {
  if (isSlideAnimating) return;

  isSlideAnimating = true;

  if (direction === "down") {
    handleScrollDown();
  } else {
    handleScrollUp();
  }
}

let isTouchActive = false;
let touchStartX = 0;
let touchStartY = 0;
let touchThreShold = 22;

containery.addEventListener(
  "touchstart",
  (e) => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  },
  {
    passive: true,
  }
);

containery.addEventListener(
  "touchend",
  (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;

    const deltaX = touchStartX - touchEndX;
    const deltaY = touchStartY - touchEndY;

    const positiveDeltaX = Math.floor(Math.abs(deltaX));
    const positiveDeltaY = Math.floor(Math.abs(deltaY));

    if (positiveDeltaY > touchThreShold && positiveDeltaY > positiveDeltaX) {
      isTouchActive = true;

      const direction = deltaY > 0 ? "down" : "up";
      handleSlideChange(direction);
    }
  },
  {
    passive: true,
  }
);

function handleScrollDown() {
  let slides = document.querySelectorAll(".slide");

  let firstSlide = slides[0];

  frontSlideIndex = (frontSlideIndex + 1) % slideData.length;

  let newBackIndex = (frontSlideIndex + 4) % slideData.length;

  let newSlideData = slideData[newBackIndex];

  let newSlide = document.createElement("div");
  newSlide.className = `slide absolute h-[400px] w-1/2 max-sm:w-[70%] top-[45%] left-1/2 -translate-y-1/2 -translate-x-1/2`;
  newSlide.innerHTML = `<img
            src="${newSlideData.image}"
            alt="${newSlideData.title}"
            class="absolute top-0 left-0 size-full object-cover"
          />

          <div class="relative z-10 size-full flex items-center justify-center">
            <h1
              class="tracking-wider slide-title translate-y-4 xl:text-[4rem] max-xl:text-[3rem] max-md:text-[2rem] text-base-100"
            >
            ${newSlideData.title}
            </h1>
          </div>`;

  slider.appendChild(newSlide);

  gsap.set(newSlide, {
    y: -12 + 12 * 5 + "%",
    z: 12 * 5,
    opacity: 0,
  });

  const newTitle = newSlide.querySelector(".slide-title");
  const newSplit = new SplitText(newTitle, {
    type: "words",
    mask: "words",
  });

  gsap.set(newSplit.words, {
    yPercent: 100,
  });

  let allSlides = document.querySelectorAll(".slide");

  allSlides.forEach((slide, index) => {
    let targetPosition = index - 1;

    gsap.to(slide, {
      y: -12 + 12 * targetPosition + "%",
      z: 12 * targetPosition,
      ease: "power4.inOut",
      opacity: targetPosition < 0 ? 0 : 1,
      duration: 0.8,
      onComplete: () => {
        if (index === 0) {
          firstSlide.remove();
          isSlideAnimating = false;
        }
      },
    });

    gsap.to(newSplit.words, {
      yPercent: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out",
      delay: 0.3,
    });
  });
}

function handleScrollUp() {
  let slides = document.querySelectorAll(".slide");

  let lastSlide = slides[slideData.length - 1];

  frontSlideIndex = (frontSlideIndex - 1 + slideData.length) % slideData.length;

  let prevSlideData = slideData[frontSlideIndex];

  let prevSlide = document.createElement("div");

  prevSlide.className =
    "slide absolute h-[400px] w-1/2 max-sm:w-[70%] top-[45%] left-1/2 -translate-y-1/2 -translate-x-1/2";

  prevSlide.innerHTML = `<img
            src="${prevSlideData.image}"
            alt="${prevSlideData.title}"
            class="absolute top-0 left-0 size-full object-cover"
          />

          <div class="relative z-10 size-full flex items-center justify-center">
            <h1
              class="tracking-wider slide-title translate-y-4 xl:text-[4rem] max-xl:text-[3rem] max-md:text-[2rem] text-base-100"
            >
            ${prevSlideData.title}
            </h1>
          </div>`;

  slider.prepend(prevSlide);

  gsap.set(prevSlide, {
    y: -12 + 12 * -1 + "%",
    z: 12 * -1,
    opacity: 0,
  });

  let allSlides = document.querySelectorAll(".slide");

  allSlides.forEach((slide, index) => {
    let targetPosition = index;

    gsap.to(slide, {
      y: -12 + 12 * targetPosition + "%",
      z: 12 * targetPosition,
      ease: "power4.inOut",
      opacity: targetPosition > 4 ? 0 : 1,
      duration: 0.8,
      onComplete: () => {
        if (index === slideData.length - 1) {
          lastSlide.remove();
          isSlideAnimating = false;
        }
      },
    });
  });

  let frontSlide = slider.querySelectorAll(".slide")[4];
  let frontTitle = frontSlide.querySelector(".slide-title");

  let newSplit = new SplitText(frontTitle, {
    type: "words",
    mask: "words",
  });

  gsap.set(newSplit.words, {
    yPercent: -100,
  });

  gsap.to(newSplit.words, {
    yPercent: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: "power3.out",
    delay: 0.3,
  });
}
