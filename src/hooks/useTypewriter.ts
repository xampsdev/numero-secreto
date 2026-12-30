import { useEffect, useState } from 'react';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useTypewriter(text: string, triggerKey: number, speedMs = 18): {
  displayedText: string;
  isTyping: boolean;
} {
  const [displayedText, setDisplayedText] = useState<string>(() =>
    prefersReducedMotion() ? text : '',
  );
  const [isTyping, setIsTyping] = useState<boolean>(() => !prefersReducedMotion() && text.length > 0);

  useEffect(() => {
    if (prefersReducedMotion() || text.length === 0) {
      setDisplayedText(text);
      setIsTyping(false);
      return;
    }

    let index = 0;
    setDisplayedText('');
    setIsTyping(true);

    const intervalId = window.setInterval(() => {
      index += 1;
      setDisplayedText(text.slice(0, index));
      if (index >= text.length) {
        window.clearInterval(intervalId);
        setIsTyping(false);
      }
    }, speedMs);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [text, triggerKey, speedMs]);

  return { displayedText, isTyping };
}
