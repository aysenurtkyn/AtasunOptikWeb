export default function sliderInit() {
  window.addEventListener("load", () => {
    const slider = document.querySelector(".slider");
    const originalSlides = Array.from(document.querySelectorAll(".slide"));
    const nextBtn = document.querySelector(".slider-btn.next");
    const prevBtn = document.querySelector(".slider-btn.prev");

    if (!slider || originalSlides.length === 0) return;

    const visible = 4;
    const total = originalSlides.length;

    const lastClones = originalSlides.slice(-visible).map(s => s.cloneNode(true));
    lastClones.forEach(c => slider.prepend(c));

    const firstClones = originalSlides.slice(0, visible).map(s => s.cloneNode(true));
    firstClones.forEach(c => slider.append(c));

    let allSlides = Array.from(slider.querySelectorAll(".slide"));
    let slideWidth;
    let index = 0;

    function recalcLayout() {
      allSlides = Array.from(slider.querySelectorAll(".slide"));
      const reference = allSlides[visible];
      slideWidth = Math.round(reference.getBoundingClientRect().width);
      const offset = visible * slideWidth;
      slider.style.transition = "none";
      slider.style.transform = `translateX(-${offset}px)`;
      setTimeout(() => {
        slider.style.transition = "transform 0.4s ease";
      }, 20);
    }

    recalcLayout();

    function moveToIndex(i) {
      const offset = visible * slideWidth;
      slider.style.transition = "transform 0.4s ease";
      slider.style.transform = `translateX(-${offset + i * slideWidth}px)`;
    }

    nextBtn?.addEventListener("click", () => {
      index++;
      moveToIndex(index);
    });

    prevBtn?.addEventListener("click", () => {
      index--;
      moveToIndex(index);
    });

    slider.addEventListener("transitionend", () => {
      if (index >= total) {
        slider.style.transition = "none";
        index = 0;
        const offset = visible * slideWidth;
        slider.style.transform = `translateX(-${offset}px)`;
        setTimeout(() => {
          slider.style.transition = "transform 0.4s ease";
        }, 20);
      } else if (index < 0) {
        slider.style.transition = "none";
        index = total - 1;
        const offset = visible * slideWidth;
        slider.style.transform = `translateX(-${offset + index * slideWidth}px)`;
        setTimeout(() => {
          slider.style.transition = "transform 0.4s ease";
        }, 20);
      }
    });

    window.addEventListener("resize", () => {
      recalcLayout();
      setTimeout(() => {
        moveToIndex(index);
      }, 30);
    });
  });

  window.addEventListener("scroll", () => {
    if (window.scrollY > 10) {
      document.body.classList.add("scrolled");
    } else {
      document.body.classList.remove("scrolled");
    }
  });
}
