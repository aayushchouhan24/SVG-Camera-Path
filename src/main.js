function setRealHeight() {
    const height = window.visualViewport?.height || window.innerHeight;
    document.documentElement.style.setProperty('--real-height', `${height}px`);
  }
  
  // Run once and on resize/scroll
  setRealHeight();
  window.addEventListener('resize', setRealHeight);
  window.addEventListener('scroll', setRealHeight);
  