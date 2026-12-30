import type { Metadata } from "next";

export const metadata: Metadata = { title: "About | April" };

// Add as much as you like. The light gray area scrolls when it's full.
export default function About() {
  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:gap-9">
      {/* The empty square for your photo */}
      <div className="aspect-square w-40 shrink-0 rounded-xl border-[1px] border-ink bg-bar sm:w-[14.375rem]" />

      <div>
        <h1 className="text-3xl font-bold">About Me</h1>
        <p className="mt-3 text-lg lg:text-[1.375rem] lg:leading-[1.875rem]">
          Hi! I’m April, a current undergrad studying mathematics and computer
          science at UCLA
        </p>
      </div>
    </div>
  );
}
