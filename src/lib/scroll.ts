export const easeInOutCubic = (t: number): number => {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

export const smoothScrollTo = (
  container: HTMLElement | Window,
  targetPosition: number,
  duration: number = 500
): Promise<void> => {
  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    if (container instanceof Window) {
      container.scrollTo(0, targetPosition);
    } else {
      container.scrollTop = targetPosition;
    }
    return Promise.resolve();
  }

  const startPosition =
    container instanceof Window ? container.scrollY : container.scrollTop;
  const distance = targetPosition - startPosition;
  let startTime: number | null = null;

  // Temporarily disable CSS scroll-behavior to ensure JS animation control
  const element = container instanceof Window ? document.documentElement : container;
  const originalScrollBehavior = getComputedStyle(element).scrollBehavior;
  element.style.scrollBehavior = 'auto';

  return new Promise((resolve) => {
    const animation = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);
      const ease = easeInOutCubic(progress);

      const nextScroll = startPosition + distance * ease;

      if (container instanceof Window) {
        container.scrollTo(0, nextScroll);
      } else {
        container.scrollTop = nextScroll;
      }

      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      } else {
        // Restore original scroll behavior
        element.style.scrollBehavior = originalScrollBehavior;
        resolve();
      }
    };

    requestAnimationFrame(animation);
  });
};

export const scrollToElement = (
  container: HTMLElement | Window,
  elementId: string,
  duration: number = 500,
  offset: number = 0
) => {
  const element = document.getElementById(elementId);
  if (!element) return;

  let targetPosition = 0;

  if (container instanceof Window) {
    const rect = element.getBoundingClientRect();
    targetPosition = window.scrollY + rect.top - offset;
  } else {
    // For a custom scroll container, we need to calculate the position relative to the container's scroll content
    const containerRect = container.getBoundingClientRect();
    const elementRect = element.getBoundingClientRect();
    
    // The position inside the scrollable area is:
    // currentScroll + (elementTop - containerTop)
    targetPosition = container.scrollTop + (elementRect.top - containerRect.top) - offset;
  }

  smoothScrollTo(container, targetPosition, duration);
  
  // Manage focus for accessibility
  element.setAttribute('tabindex', '-1');
  element.focus({ preventScroll: true });
};
