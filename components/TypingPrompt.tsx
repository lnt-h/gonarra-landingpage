"use client";

import { useEffect, useState } from "react";

export function TypingPrompt({ text }: { text: string }) {
  // Start fully typed so server HTML and no-JS visitors see the whole prompt.
  const [count, setCount] = useState(text.length);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      i += 1;
      setCount(i);
      if (i < text.length) timer = setTimeout(tick, 38);
      else
        timer = setTimeout(() => {
          i = 0;
          tick();
        }, 4200);
    };
    timer = setTimeout(tick, 900);
    return () => clearTimeout(timer);
  }, [text]);

  return (
    <span>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, count)}
        <span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[3px] animate-blink bg-violet" />
      </span>
    </span>
  );
}
