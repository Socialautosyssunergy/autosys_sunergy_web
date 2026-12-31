'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';

interface OptimizedVideoProps {
  src: string;
  fallbackSrc?: string;
  poster?: string;
  className?: string;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  controls?: boolean;
  playsInline?: boolean;
  preload?: 'auto' | 'metadata' | 'none';
  /**
   * Above-the-fold video (hero): load + autoplay immediately.
   * Default false: an autoPlay video only downloads/plays when it is
   * near the viewport, and pauses when scrolled away. This stops
   * below-fold showcase/service videos competing with the hero/LCP.
   */
  eager?: boolean;
  onError?: () => void;
  onLoad?: () => void;
  style?: React.CSSProperties;
  id?: string;
}

export default function OptimizedVideo({
  src,
  fallbackSrc,
  poster,
  className,
  autoPlay = false,
  muted = true,
  loop = true,
  controls = false,
  playsInline = true,
  preload = 'metadata',
  eager = false,
  onError,
  onLoad,
  style,
  id,
}: OptimizedVideoProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [hasError, setHasError] = useState(false);
  // Lazy autoplay videos get no src (hence no download) until near viewport.
  const [shouldLoad, setShouldLoad] = useState(eager || !autoPlay);
  const videoRef = useRef<HTMLVideoElement>(null);
  const triedFallbackRef = useRef(false);

  useEffect(() => {
    setCurrentSrc(src);
    triedFallbackRef.current = false;
    setHasError(false);
  }, [src]);

  const handleError = useCallback(() => {
    if (fallbackSrc && !triedFallbackRef.current) {
      triedFallbackRef.current = true;
      setCurrentSrc(fallbackSrc);
      return;
    }
    setHasError(true);
    onError?.();
  }, [fallbackSrc, onError]);

  // Start loading shortly before the video scrolls into view; pause off-screen.
  // No loading spinner / opacity-0 here: the poster must paint immediately
  // (it is the LCP candidate for the hero).
  useEffect(() => {
    const video = videoRef.current;
    if (!video || eager || !autoPlay) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldLoad(true);
            video.play().catch(() => { /* poster remains visible */ });
          } else {
            video.pause();
          }
        }
      },
      { rootMargin: '200px 0px', threshold: 0.1 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [eager, autoPlay, currentSrc]);

  // Once the lazy src is attached, begin playback if already in view.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad || !autoPlay || eager) return;
    const rect = video.getBoundingClientRect();
    if (rect.bottom > -200 && rect.top < window.innerHeight + 200) {
      video.play().catch(() => { /* poster remains visible */ });
    }
  }, [shouldLoad, autoPlay, eager, currentSrc]);

  if (hasError && !fallbackSrc) {
    return (
      <div className={`${className} flex items-center justify-center bg-gray-200`} style={style}>
        <div className="text-center p-4">
          <p className="text-gray-600">Video unavailable</p>
          {poster && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={poster}
              alt="Video poster"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover mt-2"
              style={{ maxWidth: '100%', maxHeight: '100%' }}
            />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <video
        key={currentSrc}
        ref={videoRef}
        src={shouldLoad ? currentSrc : undefined}
        className={className}
        style={style}
        autoPlay={autoPlay && eager}
        muted={muted}
        loop={loop}
        controls={controls}
        playsInline={playsInline}
        // Respect the caller's preload instead of forcing "auto" for every
        // autoPlay video; lazy videos download nothing until near viewport.
        preload={shouldLoad ? preload : 'none'}
        poster={poster}
        id={id}
        crossOrigin="anonymous"
        onError={handleError}
        onLoadedData={onLoad}
      >
        Your browser does not support the video tag.
      </video>
    </div>
  );
}
