"use client";

import { useEffect, useState } from "react";

export function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const root = document.documentElement;
      setProgress((100 * root.scrollTop) / Math.max(1, root.scrollHeight - root.clientHeight));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return <div className="bl-bar" style={{ width: `${progress}%` }} aria-hidden="true" />;
}
