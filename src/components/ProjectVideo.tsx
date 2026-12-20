import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { ProjectItem } from '../data/portfolioData';

type Video = NonNullable<ProjectItem['video']>;

/**
 * A looping, silent walkthrough of the real prototype (4:3, tinted background).
 * - The poster renders on the server and loads lazily.
 * - The video is only attached once the tile is close to the viewport, and it
 *   plays only while visible, so a page of tiles never downloads or decodes
 *   everything at once.
 * - Reduced-motion users get the poster only.
 */
export const ProjectVideo: React.FC<{
  video: Video;
  title: string;
  eager?: boolean;
  className?: string;
}> = ({ video, title, eager = false, className = '' }) => {
  const box = useRef<HTMLDivElement>(null);
  const el = useRef<HTMLVideoElement>(null);
  const near = useInView(box, { once: true, margin: '200px 0px' });
  const visible = useInView(box, { amount: 0.25 });
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  const attach = (near || eager) && !reduce;

  useEffect(() => {
    const v = el.current;
    if (!v) return;
    if (visible) {
      const p = v.play();
      if (p) p.catch(() => {});
    } else {
      v.pause();
    }
  }, [visible, attach]);

  return (
    <div
      ref={box}
      className={`relative aspect-[4/3] w-full overflow-hidden ${className}`}
      style={{ backgroundColor: video.tint }}
    >
      <img
        src={video.poster}
        alt={`${title}: prototype walkthrough`}
        width={1080}
        height={810}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {attach && (
        <video
          ref={el}
          src={video.src}
          poster={video.poster}
          muted
          loop
          playsInline
          autoPlay={visible}
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setReady(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${ready ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  );
};
