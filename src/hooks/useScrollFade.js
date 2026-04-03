import { useState, useEffect, useRef } from 'react';

/**
 * Custom hook to trigger a fade-in/slide-up animation 
 * when an element enters the guest's viewport.
 * * @param {number} threshold - How much of the element (0 to 1) must be visible.
 */
export const useScrollFade = (threshold = 0.1) => {
  // We start as false so the element is hidden (opacity-0) initially
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    // 1. Create the observer
    const observer = new IntersectionObserver(
      ([entry]) => {
        // 2. If the element is visible in the window
        if (entry.isIntersecting) {
          setIsVisible(true);
          
          // 3. Optimization: Once it's visible, stop watching it
          if (elementRef.current) {
            observer.unobserve(elementRef.current);
          }
        }
      },
      {
        // 4. Trigger when 10% of the component is on screen
        threshold: threshold,
        // Optional: rootMargin adds a "buffer" so it triggers slightly before it hits the bottom
        rootMargin: '0px 0px -50px 0px' 
      }
    );

    const currentElement = elementRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    // Cleanup: Disconnect the observer if the component unmounts
    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, [threshold]);

  return [elementRef, isVisible];
};