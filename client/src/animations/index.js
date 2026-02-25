import gsap from 'gsap';

export const fadeInUp = (element, delay = 0) => {
  return gsap.fromTo(
    element,
    { y: 50, opacity: 0 },
    { 
      y: 0, 
      opacity: 1, 
      duration: 0.8, 
      delay, 
      ease: 'power3.out' 
    }
  );
};

export const staggerFadeIn = (elements, delay = 0) => {
  return gsap.fromTo(
    elements,
    { y: 30, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.2,
      delay,
      ease: 'power3.out'
    }
  );
};

export const revealSection = (element) => {
  return gsap.fromTo(
    element,
    { y: 100, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        end: 'top 50%',
        scrub: false,
      },
    }
  );
};
