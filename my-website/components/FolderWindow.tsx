"use client";

import { usePathname } from "next/navigation";
import { Fragment, ViewTransition } from "react";
import PopButton from "@/components/PopButton";
import "./folder-animation.css";

// The buttons in the top bar. To add a page, add a line here and
// a matching folder with a page.tsx in app/(window).
const pages = [
  { name: "About", href: "/about" },
  { name: "Work", href: "/work" },
  { name: "Contact", href: "/contact" },
];

export default function FolderWindow({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const currentPage = pages.find((page) => page.href === pathname);

  return (
    <main className="flex h-svh items-center justify-center px-4 pb-4 pt-14 lg:py-4">
      {/* The same name as in FolderButton, so one turns into the other */}
      <ViewTransition name="folder" share="folder-opening" default="none">
        <section className="flex h-full max-h-[44.625rem] w-full max-w-[46.25rem] flex-col overflow-hidden rounded-lg border-[1px] border-ink bg-card">
          {/* Top bar */}
          <div className="flex h-12 shrink-0 items-center justify-between border-b-[1px] border-ink bg-bar px-4 sm:px-8 sm:text-xl lg:h-[3.375rem] lg:text-[1.375rem]">
            <nav className="flex items-center gap-2.5 sm:gap-6">
              {pages.map((page, index) => (
                <Fragment key={page.href}>
                  {index > 0 && <span aria-hidden="true">|</span>}
                  <PopButton
                    href={page.href}
                    current={page === currentPage}
                    className="underline-offset-4 aria-[current=page]:underline"
                  >
                    {page.name}
                  </PopButton>
                </Fragment>
              ))}
            </nav>
            <PopButton href="/" label="Close" className="whitespace-nowrap">
              [ x ]
            </PopButton>
          </div>

          {/* The light gray area, the only part that scrolls */}
          <div
            key={pathname}
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 [scrollbar-color:var(--ink)_transparent] sm:p-[1.875rem]"
          >
            {children}
          </div>

          {/* Bottom bar */}
          <div className="flex h-12 shrink-0 items-center border-t-[1px] border-ink bg-bar px-4 sm:px-8 sm:text-xl lg:h-[3.25rem] lg:text-[1.375rem]">
            {currentPage?.name}
          </div>
        </section>
      </ViewTransition>
    </main>
  );
}
