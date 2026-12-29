import { useEffect, useRef, useState } from 'react';

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function Reveal({
  as = 'div',
  children,
  className = '',
  delay = 0,
  threshold = 0.06,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(
    () => prefersReducedMotion() || typeof IntersectionObserver === 'undefined'
  );

  useEffect(() => {
    if (visible) return undefined;

    const node = ref.current;
    if (!node) return undefined;

    // Reveal immediately if already inside or above the viewport on mount
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -32px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, visible]);

  const Component = as;
  const style = delay > 0 ? { '--reveal-delay': `${delay}ms` } : undefined;
  const classes = ['reveal', visible ? 'reveal--visible' : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <Component ref={ref} className={classes} style={style}>
      {children}
    </Component>
  );
}

export default Reveal;
