import React from 'react';
import { Expand } from 'lucide-react';
import { MusabaqahPhoto } from '../types';

interface MarqueeRowProps {
  photos: MusabaqahPhoto[];
  direction?: 'left' | 'right';
  durationClass?: string;
  onSelectPhoto?: (photo: MusabaqahPhoto) => void;
  compact?: boolean;
}

const MarqueeRow: React.FC<MarqueeRowProps> = ({
  photos,
  direction = 'left',
  durationClass = 'marquee-slow',
  onSelectPhoto,
  compact = false,
}) => {
  // Duplicate the list so the CSS translateX(-50%) animation loops seamlessly.
  const track = [...photos, ...photos];
  const cardWidth = compact ? 'w-[280px] sm:w-[330px]' : 'w-[300px] sm:w-[380px] lg:w-[410px]';
  const imageAspect = compact ? 'aspect-[16/10]' : 'aspect-[16/10]';

  return (
    <div className="marquee-mask group/marquee relative w-full overflow-hidden">
      <div
        className={`flex w-max gap-5 sm:gap-6 ${
          direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'
        } ${durationClass} group-hover/marquee:[animation-play-state:paused] focus-within:[animation-play-state:paused]`}
      >
        {track.map((photo, idx) => {
          const isDuplicate = idx >= photos.length;
          return (
            <button
              key={`${photo.id}-${idx}`}
              type="button"
              onClick={() => onSelectPhoto?.(photo)}
              aria-hidden={isDuplicate || undefined}
              tabIndex={isDuplicate ? -1 : 0}
              className={`group relative ${cardWidth} shrink-0 overflow-hidden rounded-2xl border border-ink-900/10 bg-ink-950 text-left shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift`}
            >
              <div className={`relative ${imageAspect} w-full overflow-hidden`}>
                <img
                  src={photo.src}
                  alt={isDuplicate ? '' : photo.alt}
                  loading="lazy"
                  className={`h-full w-full transition duration-500 group-hover:scale-105 ${
                    photo.portrait ? 'object-contain bg-ink-950 p-1' : 'object-cover object-top'
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/20 to-transparent" />
                <span className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-ink-950/65 text-white opacity-0 ring-1 ring-white/20 backdrop-blur transition duration-200 group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <span className="inline-block rounded-full bg-gold-400/90 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em] text-ink-950">
                    {photo.edition} Edition
                  </span>
                  <p className="mt-2 font-display text-lg font-medium leading-snug text-white">
                    {photo.title}
                  </p>
                  {!compact && (
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-100/85 sm:text-[13px]">
                      {photo.caption}
                    </p>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

interface MusabaqahMarqueeProps {
  photos: MusabaqahPhoto[];
  dualRow?: boolean;
  compact?: boolean;
  onSelectPhoto?: (photo: MusabaqahPhoto) => void;
}

/**
 * Seamless infinite horizontal photo marquee for the Annual Qur'an Musabaqah.
 * Automatically pauses on hover or keyboard focus and respects reduced motion.
 */
export const MusabaqahMarquee: React.FC<MusabaqahMarqueeProps> = ({
  photos,
  dualRow = false,
  compact = false,
  onSelectPhoto,
}) => {
  if (photos.length === 0) return null;

  if (!dualRow) {
    return (
      <MarqueeRow
        photos={photos}
        direction="left"
        durationClass="marquee-speed-home"
        onSelectPhoto={onSelectPhoto}
        compact={compact}
      />
    );
  }

  // Split evenly across two counter-scrolling rows for visual energy
  const mid = Math.ceil(photos.length / 2);
  const topRow = photos.slice(0, mid);
  const bottomRow = photos.slice(mid);

  return (
    <div className="space-y-5 sm:space-y-6">
      <MarqueeRow
        photos={topRow}
        direction="left"
        durationClass="marquee-speed-top"
        onSelectPhoto={onSelectPhoto}
        compact={compact}
      />
      <MarqueeRow
        photos={bottomRow.length >= 3 ? bottomRow : photos}
        direction="right"
        durationClass="marquee-speed-bottom"
        onSelectPhoto={onSelectPhoto}
        compact={compact}
      />
    </div>
  );
};
