import { useEffect, useRef } from 'react';

export const useInfiniteScroll = (onIntersect: () => void) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) onIntersect();
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, [onIntersect]);

  return ref;
};
