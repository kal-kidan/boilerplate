import React from 'react';

import { APP_TITLE } from '../../config/app';
import { APP_LOGO_SRC } from './app-logo';

type MarkVariant = 'onLight' | 'onDark';

type MarkProps = {
  className?: string;
  /** Tunes contrast for light marketing pages vs dark app chrome. */
  variant?: MarkVariant;
};

const markVariantClass: Record<MarkVariant, string> = {
  onLight:
    'contrast-[1.16] brightness-[1.06] saturate-[1.22] drop-shadow-[0_2px_10px_rgba(49,46,129,0.38)]',
  onDark:
    'contrast-[1.1] brightness-[1.08] saturate-[1.1] drop-shadow-[0_2px_14px_rgba(0,0,0,0.5)]',
};

/** App mark (logo image in /public). */
export function PitchAiLogoMark({
  className = '',
  variant = 'onLight',
}: MarkProps) {
  return (
    <img
      src={APP_LOGO_SRC}
      alt=""
      decoding="async"
      className={`shrink-0 object-contain ${markVariantClass[variant]} ${className}`}
    />
  );
}

type NavProps = {
  className?: string;
  onPressLogo?: () => void;
  /** `onDark` = light wordmark for dark navbars (e.g. chat shell). */
  variant?: MarkVariant;
  /** Tighter mark and wordmark for single-row mobile navbars. */
  compact?: boolean;
};

export function PitchAiLogoNav({
  className = '',
  onPressLogo,
  variant = 'onLight',
  compact = false,
}: NavProps) {
  const onDark = variant === 'onDark';

  const textSize = compact ? 'text-base sm:text-lg' : 'text-lg';
  const wordmarkGap = 'gap-0';
  const markSize = compact
    ? 'h-[2em] w-auto max-w-[2.25em] -mr-1.5'
    : 'h-[2.1em] w-auto max-w-[2.35em] -mr-2';

  return (
    <button
      type="button"
      onClick={onPressLogo}
      aria-label={`${APP_TITLE} home`}
      className={`group inline-flex shrink-0 items-center rounded-xl border border-transparent bg-transparent py-1.5 pl-0.5 pr-2 text-left outline-none [-webkit-tap-highlight-color:transparent] transition focus-visible:ring-2 ${compact ? 'pr-1 sm:pr-2' : 'sm:pr-2.5'} ${onDark ? 'hover:border-white/10 hover:bg-white/5 focus-visible:ring-white/40' : 'hover:border-indigo-900/10 hover:bg-indigo-950/[0.04] focus-visible:ring-violet-500/50'} ${className}`}
    >
      <span
        className={`inline-flex items-center ${wordmarkGap} ${textSize} leading-none`}
      >
        <PitchAiLogoMark variant={variant} className={markSize} />
        <span
          className={`font-bold tracking-normal ${onDark ? 'text-white' : 'text-slate-900'}`}
        >
          itch
          <span
            className={
              onDark
                ? 'bg-gradient-to-r from-sky-200 to-cyan-200 bg-clip-text font-semibold lowercase text-transparent'
                : 'bg-gradient-to-r from-indigo-700 to-cyan-700 bg-clip-text font-semibold lowercase text-transparent'
            }
          >
            ai
          </span>
        </span>
      </span>
    </button>
  );
}
