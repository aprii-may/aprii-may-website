"use client";

import { playSound } from "@/lib/sound";

type PopButtonProps = {
  label: string; // read aloud by screen readers
  onClick?: () => void; // what the button does
  className?: string;
  children: React.ReactNode; // the icon
};

// Every button on the site uses this one, so they all grow and sound the same.
export default function PopButton({
  label,
  onClick,
  className = "",
  children,
}: PopButtonProps) {
  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    onClick?.();
    playSound();
    // On click: grow to 125%, then settle back, in 300 milliseconds.
    event.currentTarget.animate({ scale: "1.25", offset: 0.4 }, 300);
  }

  // On hover: grow to 110%.
  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={label}
      className={`cursor-pointer transition-transform duration-200 hover:scale-110 ${className}`}
    >
      {children}
    </button>
  );
}
