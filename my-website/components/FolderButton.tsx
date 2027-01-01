import Image from "next/image";
import { ViewTransition } from "react";
import PopButton from "@/components/PopButton";
import daisy from "@/public/about/daisy.png";

// The folder with a daisy on its corner.
// It opens the About page, which grows out of it.
export default function FolderButton() {
  return (
    <PopButton
      href="/about"
      label="Open folder"
      className="p-2 text-[var(--title)]"
    >
      {/* The same name as in FolderWindow, so one turns into the other */}
      <ViewTransition name="folder" share="folder-closing" default="none">
        <span className="relative block w-32 lg:w-37">
          <svg
            className="w-full"
            viewBox="0 0 149 115"
            fill="none"
            stroke="currentColor"
            strokeWidth="4.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {/* Folder and papers */}
            <path d="M2.5 112.2V7A4.7 4.7 0 0 1 7.2 2.3H45.7A4.7 4.7 0 0 1 50.4 7V16.6H131.5V34" />
            <path d="M12.1 64V26.3H122V34" />
            <path d="M24.5 44L26.3 35.8H136.5L134.3 44" />
            <path d="M16.5 45.3H146L131.9 112.2H2.5Z" />
            <path d="M12.1 11.9h.01M21.7 11.9H40.7" />
            {/* Globe */}
            <g strokeWidth="2.7">
              <circle cx="74.3" cy="79" r="20.3" />
              <ellipse cx="74.3" cy="79" rx="8.4" ry="20.3" />
              <path d="M54 79H94.6M60.5 64.7Q74.3 75 88.1 64.7M60.5 93.3Q74.3 83 88.1 93.3" />
            </g>
          </svg>
          <Image
            src={daisy}
            alt=""
            sizes="6rem"
            loading="eager"
            className="absolute -bottom-[10%] -left-[16%] w-[31%]"
          />
        </span>
      </ViewTransition>
    </PopButton>
  );
}
