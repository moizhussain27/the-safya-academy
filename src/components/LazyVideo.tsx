"use client";

import { useEffect, useRef, useState } from "react";

/** A silent looping clip that costs nothing until it is close to the screen: the picture and the film load
    then, and it plays only while it can be seen. */
export default function LazyVideo({ src, poster, className, label }: { src: string; poster: string; className?: string; label?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const v = ref.current!;
    const a = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); a.disconnect(); } }, { rootMargin: "500px 0px" });
    const b = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => { /* the picture stays */ }); else v.pause(); });
    a.observe(v);
    b.observe(v);
    return () => { a.disconnect(); b.disconnect(); };
  }, []);

  return <video ref={ref} className={className} src={src} poster={near ? poster : undefined} width={1280} height={720} muted loop playsInline preload="none" aria-label={label} />;
}
