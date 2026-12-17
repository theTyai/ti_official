// src/shared/components/ImageWithFallback.jsx
// Renders an <img> if the src resolves (see utils/assets.js); otherwise a themed
// placeholder with the title. Images load lazily and fade in once decoded, so
// nothing pops in half-drawn.
import { useEffect, useRef, useState } from 'react';
import { getAssetUrl } from '../utils/assets';

export default function ImageWithFallback({ src, alt, title, style = {}, imgStyle = {}, className, eager = false }) {
  const resolvedSrc = getAssetUrl(src) || src;
  const [failed, setFailed] = useState(!resolvedSrc);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    setFailed(!resolvedSrc);
    // Already in the cache: show it straight away.
    setLoaded(!!imgRef.current?.complete && imgRef.current.naturalWidth > 0);
  }, [resolvedSrc]);

  if (failed || !resolvedSrc) {
    return (
      <div className={`fallback ${className || ''}`} style={style} role="img" aria-label={alt || title}>
        <span>{title || alt || 'Image coming soon'}</span>
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={resolvedSrc}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      style={{ display: 'block', ...imgStyle }}
      className={`iwf${loaded ? ' is-loaded' : ''}${className ? ` ${className}` : ''}`}
    />
  );
}
