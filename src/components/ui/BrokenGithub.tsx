/** The GitHub mark split by a crack, with a sad face: shown for a project that has no repository. */
export function BrokenGithub({ className = '' }: { className?: string }) {
  const mark =
    'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z';
  return (
    <svg viewBox="0 0 16 16" role="img" aria-label="GitHub quebrado: este projeto não tem repositório" className={className}>
      <defs>
        <clipPath id="bg-left"><path d="M0 0H8.6L7 3.2 9 5.6 6.8 8.4 8.8 11 7.4 16H0Z" /></clipPath>
        <clipPath id="bg-right"><path d="M8.6 0H16V16H7.4L8.8 11 6.8 8.4 9 5.6 7 3.2Z" /></clipPath>
      </defs>
      <g clipPath="url(#bg-left)" transform="translate(-0.7 0.2) rotate(-4 8 8)"><path d={mark} fill="currentColor" /></g>
      <g clipPath="url(#bg-right)" transform="translate(0.7 0.7) rotate(4 8 8)"><path d={mark} fill="currentColor" /></g>
      {/* sad face */}
      <g fill="currentColor">
        <circle cx="5.8" cy="6.6" r="0.75" />
        <circle cx="10.4" cy="7" r="0.75" />
      </g>
      <path d="M6 10.6q2-1.5 4 .1" fill="none" stroke="currentColor" strokeWidth="0.7" strokeLinecap="round" />
      <path d="M11.4 7.8q.35.6 0 1" fill="none" stroke="#6fb3ff" strokeWidth="0.45" strokeLinecap="round" />
    </svg>
  );
}
