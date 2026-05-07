import { useState, useEffect } from 'react';

const getSize = () => {
  if (typeof window === 'undefined') return { width: 0, height: 0 };
  return { width: window.innerWidth, height: window.innerHeight };
};

// Думала прикрутить throttle, но React сам батчит ресайзы — пока хватает.
// Если на мобилках начнёт лагать — оберну в requestAnimationFrame.
export function useWindowSize() {
  const [size, setSize] = useState(getSize);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleResize = () => setSize(getSize());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return size;
}

export default useWindowSize;
