export const animateCounter = (setter, target, duration = 2000) => {
  let start = 0;
  const increment = target / (duration / 16);
  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      setter(target);
      clearInterval(timer);
    } else {
      setter(Math.floor(start));
    }
  }, 16);
  return timer;
};

export const scrollToSection = (id) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};