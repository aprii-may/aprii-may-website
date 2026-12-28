export default function FolderButton() {
  return (
    <button
      type="button"
      aria-label="Open folder"
      className="cursor-pointer rounded-lg p-2 text-ink transition-transform duration-200 hover:-translate-y-1 hover:scale-105 active:translate-y-0 active:scale-95"
    >
      <svg
        className="w-32 sm:w-36"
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
    </button>
  );
}
