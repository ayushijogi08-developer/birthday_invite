import React, { useEffect, useRef, useState } from 'react';

export interface SafeImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string;
  alt: string;
  /** Optional soft gradient used if image fails to load */
  fallbackGradient?: string;
  /** Strip solid green-screen background via Canvas chroma-key */
  chromaKey?: boolean;
  /** Wrapper className when rendering chroma-keyed canvas or fallback */
  wrapperClassName?: string;
}

const DEFAULT_GRADIENT =
  'linear-gradient(135deg, #1B2A5C 0%, #15265E 55%, #23356E 100%)';

/**
 * Typed <SafeImage> component:
 * - Lazy-loads and decodes asynchronously
 * - Never renders broken image icons or placeholder text on error; falls back to a soft gradient
 * - Supports optional Canvas chroma-keying for green-screen assets
 */
export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  fallbackGradient = DEFAULT_GRADIENT,
  chromaKey = false,
  style,
  ...rest
}) => {
  const [hasError, setHasError] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    setHasError(false);
    setIsReady(false);
  }, [src]);

  useEffect(() => {
    if (!chromaKey) return;

    let cancelled = false;
    const img = new Image();
    img.decoding = 'async';
    img.src = src;

    img.onload = async () => {
      if (cancelled) return;
      try {
        if (typeof img.decode === 'function') {
          await img.decode().catch(() => {});
        }
        if (cancelled) return;

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return;

        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        ctx.drawImage(img, 0, 0);

        const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = frame.data;

        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] < 10) continue;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];

          // Detect green-screen pixels (green dominant over red and blue)
          const greenExcess = g - Math.max(r, b);
          if (g > 45 && greenExcess > 18) {
            // Smooth alpha transition at edges
            const alpha = Math.max(0, Math.min(255, 255 - (greenExcess - 18) * 9));
            data[i + 3] = alpha < 35 ? 0 : alpha;
            // Despill green fringe
            if (data[i + 3] > 0) {
              data[i + 1] = Math.min(g, Math.max(r, b) + 6);
            }
          }
        }

        ctx.putImageData(frame, 0, 0);
        setIsReady(true);
      } catch {
        if (!cancelled) setHasError(true);
      }
    };

    img.onerror = () => {
      if (!cancelled) setHasError(true);
    };

    return () => {
      cancelled = true;
    };
  }, [src, chromaKey]);

  if (hasError) {
    return (
      <div
        aria-label={alt}
        role="img"
        className={`block w-full h-full ${wrapperClassName} ${className}`}
        style={{ background: fallbackGradient, ...style }}
      />
    );
  }

  if (chromaKey) {
    return (
      <canvas
        ref={canvasRef}
        aria-label={alt}
        role="img"
        className={`transition-opacity duration-500 ${
          isReady ? 'opacity-100' : 'opacity-0'
        } ${className}`}
        style={style}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onLoad={(e) => {
        const target = e.currentTarget;
        if (typeof target.decode === 'function') {
          target.decode().catch(() => {}).finally(() => setIsReady(true));
        } else {
          setIsReady(true);
        }
      }}
      onError={() => setHasError(true)}
      className={`transition-opacity duration-500 ${
        isReady ? 'opacity-100' : 'opacity-0'
      } ${className}`}
      style={style}
      {...rest}
    />
  );
};
