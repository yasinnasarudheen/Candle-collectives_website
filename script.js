document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector(".hero-track");
  const slides = Array.from(track.children);
  const prev = document.querySelector(".prev");
  const next = document.querySelector(".next");

  let index = 1;
  let interval;

  const firstClone = slides[0].cloneNode(true);
  const lastClone = slides[slides.length - 1].cloneNode(true);

  track.appendChild(firstClone);
  track.insertBefore(lastClone, slides[0]);

  const allSlides = Array.from(track.children);
  const slideWidth = 100;

  track.style.transform = `translateX(-${slideWidth * index}%)`;

  function updateActive() {
    allSlides.forEach(slide => slide.classList.remove("active"));
    allSlides[index].classList.add("active");
  }

  function move() {
    track.style.transition = "transform 0.8s ease-in-out";
    track.style.transform = `translateX(-${slideWidth * index}%)`;
    updateActive();
  }

  function nextSlide() {
    index++;
    move();
    if (index === allSlides.length - 1) {
      setTimeout(() => {
        track.style.transition = "none";
        index = 1;
        track.style.transform = `translateX(-${slideWidth * index}%)`;
        updateActive();
      }, 800);
    }
  }

  function prevSlide() {
    index--;
    move();
    if (index === 0) {
      setTimeout(() => {
        track.style.transition = "none";
        index = allSlides.length - 2;
        track.style.transform = `translateX(-${slideWidth * index}%)`;
        updateActive();
      }, 800);
    }
  }

  function startAuto() {
    interval = setInterval(nextSlide, 3500);
  }

  function resetAuto() {
    clearInterval(interval);
    startAuto();
  }

  next.addEventListener("click", () => {
    nextSlide();
    resetAuto();
  });

  prev.addEventListener("click", () => {
    prevSlide();
    resetAuto();
  });

  updateActive();
  startAuto();
});
