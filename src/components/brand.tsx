export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="39" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M50 0v17M50 83v17M0 50h17M83 50h17"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="m21 56 18-25 16 21 9-12 16 20M21 65c15-15 35 15 58-3M29 73c13-7 26 6 42-1"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <path d="m50 9-3 10h6z" fill="currentColor" />
    </svg>
  );
}
export function Brand() {
  return (
    <span className="brand">
      <Mark />
      <span>
        <strong>
          VOSTOK <em>WAVE</em>
        </strong>
        <small>BEYOND THE ORDINARY</small>
      </span>
    </span>
  );
}
