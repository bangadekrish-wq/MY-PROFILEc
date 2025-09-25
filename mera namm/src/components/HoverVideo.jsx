import React, { useRef } from 'react';

export default function HoverVideo({ src, style }) {
  const ref = useRef(null);
  return (
    <video
      ref={ref}
      muted
      playsInline
      loop
      controls={false}
      onMouseEnter={() => ref.current && ref.current.play()}
      onMouseLeave={() => ref.current && ref.current.pause()}
      style={style}
    >
      <source src={src} />
    </video>
  );
}


