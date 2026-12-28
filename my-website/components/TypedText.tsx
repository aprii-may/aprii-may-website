"use client";

import { useEffect, useState } from "react";

// All times are in milliseconds. Bigger numbers are slower.
const TYPE_KEY = 150; // the same wait after every letter
const ERASE_KEY = 55;
const PAUSE_WHEN_TYPED = 2500; // how long the finished text stays
const PAUSE_WHEN_EMPTY = 700;

// Types the text, erases it, and repeats for as long as the page is open.
export default function TypedText({ text }: { text: string }) {
  const [typedCount, setTypedCount] = useState(0);

  useEffect(() => {
    let count = 0;
    let erasing = false;
    let timer = setTimeout(step, PAUSE_WHEN_EMPTY);

    function step() {
      count += erasing ? -1 : 1;
      setTypedCount(count);

      let wait = erasing ? ERASE_KEY : TYPE_KEY;
      if (count === text.length) {
        erasing = true;
        wait = PAUSE_WHEN_TYPED;
      } else if (count === 0) {
        erasing = false;
        wait = PAUSE_WHEN_EMPTY;
      }
      timer = setTimeout(step, wait);
    }

    return () => { 
      clearTimeout(timer);
      setTypedCount(0);
    };
    
  }, [text]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, typedCount)}
        {/* The blinking cursor */}
        <span className="absolute ml-[0.05em] mt-[0.2em] h-[1em] w-[0.06em] animate-pulse bg-current" />
        {/* Letters not typed yet: hidden, but they hold the space so nothing moves */}
        <span className="invisible">
          {text.slice(typedCount)}
        </span>
      </span>
    </>
  );
}
