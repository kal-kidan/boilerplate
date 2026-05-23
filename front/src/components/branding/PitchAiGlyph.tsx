import React from 'react';

/** Points for the filled send / paper-plane mark (24×24 viewBox). */
export const PITCH_AI_SEND_POINTS = '22 2 15 22 11 13 2 9 22 2';

/** Standalone 24×24 icon (e.g. hero pill). */
export function PitchAiSendGlyphIcon({
  className = '',
  title,
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox='0 0 24 24'
      className={className}
      xmlns='http://www.w3.org/2000/svg'
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {title ? <title>{title}</title> : null}
      <polygon points={PITCH_AI_SEND_POINTS} fill='currentColor' />
    </svg>
  );
}
