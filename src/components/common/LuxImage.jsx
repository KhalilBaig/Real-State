import { useState } from "react";

/**
 * Image wrapper with a graceful, on-brand fallback if a source
 * fails to load (e.g. offline demo, blocked hotlink) instead of
 * a broken-image icon.
 */
export default function LuxImage({ src, alt, className = "", imgClassName = "" }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-ink text-stone/40 ${className}`}
        aria-label={alt}
      >
        <span className="font-display italic text-sm tracking-wide">
          Sterling &amp; Rowe
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${className} ${imgClassName}`}
    />
  );
}
