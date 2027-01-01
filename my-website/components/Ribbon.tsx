"use client";

import { playSound } from "@/lib/sound";

type RibbonProps = {
  href?: string; // if it's a link, where it goes (it opens in a new tab)
  children: React.ReactNode;
};

// A banner with a notch cut out of its right end. It stretches to fit its text.
// It grows and pops when a mouse moves onto it, and pops when it's tapped.
export default function Ribbon({ href, children }: RibbonProps) {
  const shared = {
    className:
      "relative block py-1 pl-2.5 pr-[7%] transition-transform duration-200 ease-out hover:scale-[1.03]",
    onPointerEnter: (event: React.PointerEvent) => {
      if (event.pointerType === "mouse") playSound();
    },
    onPointerUp: (event: React.PointerEvent) => {
      if (event.pointerType !== "mouse") playSound();
    },
  };

  const banner = (
    <>
      <svg
        className="absolute inset-0 size-full overflow-visible fill-bar stroke-ink"
        viewBox="0 0 413 70"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M24 0.5H409Q414.5 2 411 8L388 28Q382 35 388 42L411 62Q414.5 68 409 69.5H24Q0.5 69 0.5 61V9Q0.5 1 24 0.5Z"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="relative">{children}</div>
    </>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...shared}>
        {banner}
      </a>
    );
  }

  return <div {...shared}>{banner}</div>;
}
