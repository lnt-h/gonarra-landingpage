"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

export function TypingPrompt({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduce) return;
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
  }, [text, reduce]);

  const shown = reduce ? text : text.slice(0, count);
  return (
    <span>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {shown}
        <span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[3px] animate-blink bg-violet" />
      </span>
    </span>
  );
}
