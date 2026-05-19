import { useState, useEffect } from 'react';

export function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const handler = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setP(max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0);
    };
    handler();
    window.addEventListener('scroll', handler, { passive: true });
    window.addEventListener('resize', handler);
    return () => {
      window.removeEventListener('scroll', handler);
      window.removeEventListener('resize', handler);
    };
  }, []);
  return p;
}

export function useScrollDirection() {
  const [reversing, setReversing] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    let to: ReturnType<typeof setTimeout>;
    const handler = () => {
      const cur = window.scrollY;
      const diff = cur - last;
      if (Math.abs(diff) > 2) {
        setReversing(diff < 0);
        clearTimeout(to);
        to = setTimeout(() => setReversing(false), 320);
        last = cur;
      }
    };
    window.addEventListener('scroll', handler, { passive: true });
    return () => {
      window.removeEventListener('scroll', handler);
      clearTimeout(to);
    };
  }, []);
  return reversing;
}

export function useMouse() {
  const [m, setM] = useState({ x: -9999, y: -9999 });
  useEffect(() => {
    const h = (e: MouseEvent) => setM({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', h);
    return () => window.removeEventListener('mousemove', h);
  }, []);
  return m;
}

export function useIsMobile() {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);
  useEffect(() => {
    const h = () => setM(window.innerWidth < 768);
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);
  return m;
}

export function useFitScale(designWidth: number, sidePad = 96) {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const calc = () => {
      const available = window.innerWidth - sidePad;
      setScale(Math.max(0.4, Math.min(1, available / designWidth)));
    };
    calc();
    window.addEventListener('resize', calc);
    return () => window.removeEventListener('resize', calc);
  }, [designWidth, sidePad]);
  return scale;
}
