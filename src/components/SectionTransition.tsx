import React from 'react';

interface SectionTransitionProps {
  from: 'navy' | 'ivory';
  to: 'navy' | 'ivory';
}

/**
 * 160px tall multi-stop gradient bridge + thin gold sparkle divider
 * so dark and light sections blend seamlessly with zero visible edge.
 */
export const SectionTransition: React.FC<SectionTransitionProps> = ({
  from,
  to,
}) => {
  const gradient =
    from === 'navy' && to === 'ivory'
      ? 'linear-gradient(to bottom, #15265E 0%, #23397F 28%, #5A4C3E 58%, #CDB98A 82%, #FAF6EC 100%)'
      : 'linear-gradient(to bottom, #FAF6EC 0%, #CDB98A 18%, #5A4C3E 42%, #23397F 72%, #15265E 100%)';

  return (
    <div
      aria-hidden="true"
      className="relative z-10 flex h-28 w-full items-center justify-center"
      style={{ background: gradient }}
    >
      <div className="flex w-3/4 items-center justify-center gap-3 opacity-80">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-champagne/75 to-champagne" />
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          className="shrink-0 text-champagne"
        >
          <path
            d="M7 0.5 L8.6 5.4 L13.5 7 L8.6 8.6 L7 13.5 L5.4 8.6 L0.5 7 L5.4 5.4 Z"
            fill="currentColor"
          />
        </svg>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent via-champagne/75 to-champagne" />
      </div>
    </div>
  );
};
