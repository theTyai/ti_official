// src/shared/hooks/useCopy.js – copy text to the clipboard and flip `copied`
// for a moment so the button can say so.
import { useEffect, useRef, useState } from 'react';

export function useCopy(getText, resetMs = 2000) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(getText());
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), resetMs);
    } catch { /* clipboard blocked: the visible text or link still works */ }
  };
  return [copied, copy];
}
