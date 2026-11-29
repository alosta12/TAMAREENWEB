import React from 'react';

interface PhoneFrameProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

/** Real app screenshot inside a minimal device frame. Screens are 1206×2622 (iPhone), so aspect ≈ 0.46. */
const PhoneFrame: React.FC<PhoneFrameProps> = ({ src, alt, className = '', priority = false }) => (
  <div
    className={`aspect-[1206/2622] rounded-[44px] bg-neutral-900 p-[7px] ring-1 ring-white/15 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.9)] ${className}`}
  >
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-cover rounded-[37px] select-none"
      draggable={false}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
    />
  </div>
);

export default PhoneFrame;
