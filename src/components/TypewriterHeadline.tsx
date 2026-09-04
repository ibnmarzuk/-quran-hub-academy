import React, { useState, useEffect } from 'react';

const HIGHLIGHTED_PHRASES = [
  "Strengthen Your Recitation.",
  "Master Proper Tajweed.",
  "Memorize With Consistency.",
  "Begin Your Hifz Journey.",
  "Learn Arabic Phonics."
];

export const TypewriterHeadline: React.FC = () => {
  // Phase management
  // 0: Typing line 1 ("Learn the Qur’an.")
  // 1: Typing line 2 initial ("Strengthen Your Recitation.")
  // 2: Typing line 3 ("Grow With Guidance.")
  // 3: Completed initial headline, rotating line 2
  const [phase, setPhase] = useState<number>(0);

  const [line1, setLine1] = useState<string>('');
  const [line2, setLine2] = useState<string>('');
  const [line3, setLine3] = useState<string>('');

  const [phraseIndex, setPhraseIndex] = useState<number>(0);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  // Line 1 typing
  useEffect(() => {
    if (phase !== 0) return;
    const target = "Learn the Qur’an.";
    if (line1.length < target.length) {
      const timeout = setTimeout(() => {
        setLine1(target.slice(0, line1.length + 1));
      }, 45);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setPhase(1);
      }, 180);
      return () => clearTimeout(timeout);
    }
  }, [phase, line1]);

  // Line 2 initial typing
  useEffect(() => {
    if (phase !== 1) return;
    const target = HIGHLIGHTED_PHRASES[0];
    if (line2.length < target.length) {
      const timeout = setTimeout(() => {
        setLine2(target.slice(0, line2.length + 1));
      }, 45);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setPhase(2);
      }, 180);
      return () => clearTimeout(timeout);
    }
  }, [phase, line2]);

  // Line 3 initial typing
  useEffect(() => {
    if (phase !== 2) return;
    const target = "Grow With Guidance.";
    if (line3.length < target.length) {
      const timeout = setTimeout(() => {
        setLine3(target.slice(0, line3.length + 1));
      }, 45);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setPhase(3); // Enter rotating cycle
      }, 2500);
      return () => clearTimeout(timeout);
    }
  }, [phase, line3]);

  // Phase 3: Cycling Line 2
  useEffect(() => {
    if (phase !== 3) return;

    const currentTarget = HIGHLIGHTED_PHRASES[phraseIndex];

    if (!isDeleting) {
      // Typing forward
      if (line2.length < currentTarget.length) {
        const timeout = setTimeout(() => {
          setLine2(currentTarget.slice(0, line2.length + 1));
        }, 50);
        return () => clearTimeout(timeout);
      } else {
        // Pause when full phrase is displayed
        const timeout = setTimeout(() => {
          setIsDeleting(true);
        }, 2800);
        return () => clearTimeout(timeout);
      }
    } else {
      // Deleting backward
      if (line2.length > 0) {
        const timeout = setTimeout(() => {
          setLine2(currentTarget.slice(0, line2.length - 1));
        }, 28);
        return () => clearTimeout(timeout);
      } else {
        // Move to next phrase
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % HIGHLIGHTED_PHRASES.length);
      }
    }
  }, [phase, line2, isDeleting, phraseIndex]);

  return (
    <h1 
      className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-brand-brown-900 tracking-tight leading-[1.16] min-h-[3.6em] sm:min-h-[3.5em]"
      aria-label="Learn the Qur’an. Strengthen Your Recitation. Grow With Guidance."
    >
      {/* Line 1 */}
      <span className="inline">
        {line1}
        {phase === 0 && (
          <span 
            className="inline-block w-[3px] sm:w-[4px] h-[0.85em] bg-brand-gold-600 ml-1.5 align-middle animate-pulse" 
            aria-hidden="true" 
          />
        )}
      </span>

      <br className="hidden sm:inline" />
      <span className="sm:hidden inline"> </span>

      {/* Line 2 (Highlighted in Brand Gold) */}
      <span className="text-brand-gold-600 inline">
        {line2}
        {(phase === 1 || phase === 3) && (
          <span 
            className="inline-block w-[3px] sm:w-[4px] h-[0.85em] bg-brand-gold-600 ml-1.5 align-middle animate-pulse" 
            aria-hidden="true" 
          />
        )}
      </span>

      <br className="hidden sm:inline" />
      <span className="sm:hidden inline"> </span>

      {/* Line 3 */}
      <span className="inline">
        {line3}
        {phase === 2 && (
          <span 
            className="inline-block w-[3px] sm:w-[4px] h-[0.85em] bg-brand-gold-600 ml-1.5 align-middle animate-pulse" 
            aria-hidden="true" 
          />
        )}
      </span>
    </h1>
  );
};
