"use client";

import Link from "next/link";
import { playSound } from "@/lib/sound";

type PopButtonProps = {
  label?: string; // read aloud by screen readers when there's no text to read
  href?: string; // the page it opens, if it opens one
  current?: boolean; // true when that page is already open
  onClick?: () => void; // what the button does, if it doesn't open a page
  className?: string;
  children: React.ReactNode; // the icon or text
};

// Every button on the site uses this one, so they all grow and sound the same.
export default function PopButton({
  label,
  href,
  current,
  onClick,
  className = "",
  children,
}: PopButtonProps) {
  function handleClick(event: React.MouseEvent<HTMLElement>) {
    onClick?.();
    playSound();
    // On click: grow to 125%, then settle back, in 300 milliseconds.
    event.currentTarget.animate({ scale: "1.25", offset: 0.4 }, 300);
  }

  const shared = {
    onClick: handleClick,
    "aria-label": label,
    // On hover: grow to 110%.
    className: `inline-block cursor-pointer transition-transform duration-200 hover:scale-110 ${className}`,
  };

  if (href) {
    return (
      <Link
        href={href}
        // Links to other websites open in a new tab.
        target={href.startsWith("http") ? "_blank" : undefined}
        aria-current={current ? "page" : undefined}
        {...shared}
      >
        {children}
      </Link>
    );
  }

  return (
    <button type="button" {...shared}>
      {children}
    </button>
  );
}
