import { useEffect, useState } from 'react';

export function useTypewriter(lines: string[], typingSpeed = 55, pauseMs = 2200) {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentLine = lines[lineIndex] ?? '';
  const displayText = currentLine.slice(0, charIndex);

  useEffect(() => {
    if (lines.length === 0) return;

    const isComplete = charIndex === currentLine.length && !isDeleting;
    const isEmpty = charIndex === 0 && isDeleting;

    let delay = typingSpeed;
    if (isComplete) delay = pauseMs;
    else if (isDeleting) delay = typingSpeed / 2;

    const timer = window.setTimeout(() => {
      if (isComplete) {
        setIsDeleting(true);
        return;
      }
      if (isEmpty) {
        setIsDeleting(false);
        setLineIndex((i) => (i + 1) % lines.length);
        return;
      }
      setCharIndex((c) => c + (isDeleting ? -1 : 1));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charIndex, currentLine, isDeleting, lineIndex, lines, pauseMs, typingSpeed]);

  return displayText;
}
