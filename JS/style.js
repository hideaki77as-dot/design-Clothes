const loadingAreaGrey = document.querySelector('#loading');
const loadingAreaGreen = document.querySelector('#loading-screen')
const loadingText = document.querySelector('#loading p')

window.addEventListener('load',() => {
  loadingAreaGrey.animate(
    {
      opacity: [1, 0],
      visibility: 'hidden',
    },
    {
      duration: 2000,
      delay: 1200,
      easing: 'ease',
      fill: 'forwards',
    }
  );

  loadingAreaGreen.animate(
    {
      transform: ['translateY(100vh)', 'translateY(0)', 'translateY(-100vh)']
    },
    {
      duration: 2000,
      delay: 800,
      easing: 'ease',
      fill: 'forwards',
    }
  );
  loadingText.animate(
    [
      {
        opacity: 1,
        offset: .8
      },
      {
        opacity: 0,
        offset: 1
      },
    ],
    {
      duration: 1200,
      easing: 'ease',
      fill: 'forwards',
    }  
  );
});

const menuOpen = document.querySelector('#menu-open');
const menuClose = document.querySelector('#menu-close');
const menuPanel = document.querySelector('#menu-panel');
const menuItems = document.querySelectorAll('#menu-panel li');
const menuOptions = {
  duration: 1400,
  easing: 'ease',
  fill: 'forwards',
};

menuOpen.addEventListener('click', () => {
  menuPanel.animate({transform: ['translateX(100vw)', 'translateX(0)']}, menuOptions);
  menuItems.forEach((menuItem, index) => {
    menuItem.animate(
      {
        opacity: [0, 1],
        transform: ['translateX(2rem)', 'translateX(0)'],
      },
      {
        duration: 2400,
        delay: 300 * index,
        easing: 'ease',
        fill: 'forwards',
      }
    );
  });
});

menuClose.addEventListener('click', () => {
  menuPanel.animate({transform: ['translateX(0)', 'translateX(100vw)']}, menuOptions);
  menuItems.forEach((menuItem) => {
    menuItem.animate({opacity: [1, 0]}, menuOptions);
  });
});

const animateFade = (entries, obs) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting){
      entry.target.animate(
        {
          opacity: [0, 1],
          filter: ['blur(.4rem)','blur(0)'],
        },
        {
          duration: 2000,
          easing: 'ease',
          fill: 'forwards',
        }
      );
      obs.unobserve(entry.target);
    }
  });
};

const fadeObserver = new IntersectionObserver(animateFade);

const fadeElements = document.querySelectorAll('.fadein');
fadeElements.forEach((fadeElement) => {
  fadeObserver.observe(fadeElement);
});

const mainImage = document.querySelector('.gallery-image img');
const thumbImages =document.querySelectorAll('.gallery-thumbnails img');

if (mainImage) {
  thumbImages.forEach((thumbImage) => {
    thumbImage.addEventListener('mouseover', (event) => {
      mainImage.src = event.target.src;
      mainImage.animate(
        [
          { opacity: 0 },
          { opacity: 1 },
        ],
        {
          duration: 500,
        }
      );
    });
  });
}