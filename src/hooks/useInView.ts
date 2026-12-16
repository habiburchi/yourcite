import { useEffect, useRef, useState } from "react";

/**
 * Mengembalikan [ref, seen]. `seen` menjadi true sekali saja
 * saat elemen pertama kali terlihat di layar (dipakai untuk animasi masuk).
 */
export function useInView<T extends Element>(threshold: number) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, seen] as const;
}
