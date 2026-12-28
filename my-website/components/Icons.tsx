import type { ReactNode } from "react";

// Every icon takes the text color around it, so change it with a class
// such as text-ink, and change the size with a class such as size-8.
type IconProps = { className?: string };

function Icon({
  className = "size-7",
  children,
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      className={className}
      viewBox="0 0 26 26"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function SunIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <circle cx="13" cy="13" r="6" strokeWidth="1.8" />
      <path
        strokeWidth="1.8"
        d="M13 0V4M13 22V26M0 13H4M22 13H26M3.9 3.9L6.7 6.7M19.3 19.3L22.1 22.1M3.9 22.1L6.7 19.3M19.3 6.7L22.1 3.9"
      />
    </Icon>
  );
}

export function MoonIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path
        fill="currentColor"
        stroke="none"
        d="M12.7 2.7A10.3 10.3 0 1 0 22.9 17.4A9 9 0 0 1 12.7 2.7Z"
      />
    </Icon>
  );
}

export function SoundOnIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path
        fill="currentColor"
        stroke="none"
        d="M1 7.6H4V18.4H1ZM5.9 7.2L12.7 2.8V23.2L5.9 18.8Z"
      />
      <path
        strokeWidth="1.4"
        d="M14.4 10.3Q16.7 13 14.4 15.7M17.4 7.2Q21.8 13 17.4 18.8M20.4 4.3Q27.4 13 20.4 21.7"
      />
    </Icon>
  );
}

export function SoundOffIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path
        fill="currentColor"
        stroke="none"
        d="M1 7.6H4V18.4H1ZM5.9 7.2L12.7 2.8V23.2L5.9 18.8Z"
      />
      <path strokeWidth="1.4" d="M17 9.6L23.8 16.4M23.8 9.6L17 16.4" />
    </Icon>
  );
}
