document.addEventListener('DOMContentLoaded', () => {

  const toggleButton = document.querySelector('#theme-toggle');
  const bodyElement = document.body;

  const currentTheme = localStorage.getItem('theme');
  if (currentTheme === 'dark') {
    bodyElement.classList.add('dark-mode');
    if (toggleButton) toggleButton.textContent = '☀️ Light Mode';
  }

  if (toggleButton) {
    toggleButton.addEventListener('click', function () {
      bodyElement.classList.toggle('dark-mode');

      if (bodyElement.classList.contains('dark-mode')) {
        toggleButton.textContent = '☀️ Light Mode';
        localStorage.setItem('theme', 'dark');
      } else {
        toggleButton.textContent = '🌙 Dark Mode';
        localStorage.setItem('theme', 'light');
      }
    });
  }

  const recommendBtn = document.querySelector('#recommend-btn');
  const recommendationResult = document.querySelector('#recommendation-result');

  const drinks = [
    "Iced Coconut Latte",
    "Velvet Latte",
    "Dirty Mocha",
    "Matcha Expreso",
    "Brown Sugar Boba Latte",
    "Grape Ice Americano"
  ];

  if (recommendBtn && recommendationResult) {
    recommendBtn.addEventListener('click', () => {
      const randomDrink = drinks[Math.floor(Math.random() * drinks.length)];

      recommendationResult.style.opacity = '0';
      recommendationResult.innerHTML = `You should try the <strong>${randomDrink}</strong> today!`;
      recommendationResult.style.color = 'var(--accent)';

      setTimeout(() => {
        recommendationResult.style.transition = 'opacity 0.5s';
        recommendationResult.style.opacity = '1';
      }, 100);
    });
  }

  const track = document.querySelector('.carousel-track');
  const slides = document.querySelectorAll('.carousel-slide');
  const prevBtn = document.querySelector('.prev-btn');
  const nextBtn = document.querySelector('.next-btn');

  const originalCount = 3;
  let currentIndex = 0;
  let isTransitioning = false;
  let autoSlideInterval;

  const getVisibleSlides = () => window.innerWidth <= 768 ? 1 : 3;

  const updateCarousel = (index, transition = true) => {
    if (!track) return; 

    const visibleSlides = getVisibleSlides();
    const slideWidth = 100 / visibleSlides;

    track.style.transition = transition ? 'transform 0.5s ease-in-out' : 'none';
    track.style.transform = `translateX(-${index * slideWidth}%)`;
  };

  const handleNext = () => {
    if (isTransitioning || !track) return;
    isTransitioning = true;
    currentIndex++;
    updateCarousel(currentIndex);
  };

  const handlePrev = () => {
    if (isTransitioning || !track) return;
    isTransitioning = true;
    currentIndex--;
    updateCarousel(currentIndex);
  };

  if (track) {
    track.addEventListener('transitionend', () => {
      isTransitioning = false;

      if (currentIndex >= originalCount) {
        currentIndex = currentIndex % originalCount;
        updateCarousel(currentIndex, false);
      }
    });
  }

  const safePrev = () => {
    if (isTransitioning || !track) return;

    if (currentIndex === 0) {
      isTransitioning = true;
      currentIndex = originalCount;
      updateCarousel(currentIndex, false);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          isTransitioning = false;
          handlePrev();
        });
      });
    } else {
      handlePrev();
    }
  };

  if (nextBtn) nextBtn.addEventListener('click', () => {
    handleNext();
    resetTimer();
  });

  if (prevBtn) prevBtn.addEventListener('click', () => {
    safePrev();
    resetTimer();
  });

  const startTimer = () => {
    if (!track) return;
    autoSlideInterval = setInterval(handleNext, 4000);
  };

  const resetTimer = () => {
    clearInterval(autoSlideInterval);
    startTimer();
  };

  window.addEventListener('resize', () => {
    updateCarousel(currentIndex, false);
  });

  if (track && slides.length > 0) {
    startTimer();
  }
});
