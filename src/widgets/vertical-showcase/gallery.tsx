import Image from 'next/image';
import React from 'react';

interface ImageItem {
  id: string;
  src: string;
  alt: string;
}

const COLUMNS_DATA: ImageItem[][] = [
  [
    { id: '1', src: 'https://pub-bc4cae30cb704275a2d82ae56b32c9b6.r2.dev/cfs/gallery-20.jpg', alt: 'Gallery Image 1' },
    { id: '2', src: 'https://pub-bc4cae30cb704275a2d82ae56b32c9b6.r2.dev/cfs/camp/indoor-group-insturctions-2.jpeg', alt: 'Gallery Image 2' },
    { id: '3', src: 'https://pub-bc4cae30cb704275a2d82ae56b32c9b6.r2.dev/cfs/onlinesessions-image.jpg', alt: 'Gallery Image 3' },
  ],
  [
    { id: '4', src: 'https://pub-bc4cae30cb704275a2d82ae56b32c9b6.r2.dev/cfs/camp/outdoor-group-photo-athletes-camp.jpeg', alt: 'Gallery Image 4' },
    { id: '5', src: 'https://pub-bc4cae30cb704275a2d82ae56b32c9b6.r2.dev/cfs/dcpa-cover.jpg', alt: 'Gallery Image 5' },
    { id: '6', src: 'https://pub-bc4cae30cb704275a2d82ae56b32c9b6.r2.dev/cfs/onlinesessions-image.jpg', alt: 'Gallery Image 6' },
  ],
  [
    { id: '7', src: 'https://pub-bc4cae30cb704275a2d82ae56b32c9b6.r2.dev/cfs/camp/indoor-group-instructions-1.jpeg', alt: 'Gallery Image 7' },
    { id: '8', src: 'https://pub-bc4cae30cb704275a2d82ae56b32c9b6.r2.dev/cfs/Onslow-3.webp', alt: 'Gallery Image 8' },
    { id: '9', src: 'https://pub-bc4cae30cb704275a2d82ae56b32c9b6.r2.dev/cfs/dcpa-cover.jpg', alt: 'Gallery Image 9' },
  ],
  [
    { id: '10', src: 'https://pub-bc4cae30cb704275a2d82ae56b32c9b6.r2.dev/cfs/gallery-20.jpg', alt: 'Gallery Image 10' },
    { id: '11', src: 'https://pub-bc4cae30cb704275a2d82ae56b32c9b6.r2.dev/cfs/camp/indoor-group-insturctions-2.jpeg', alt: 'Gallery Image 11' },
    { id: '12', src: 'https://pub-bc4cae30cb704275a2d82ae56b32c9b6.r2.dev/cfs/dcpa-cover.jpg', alt: 'Gallery Image 12' },
  ],
];

interface VerticalShowcaseProps {
  /** Speed of animation in seconds (default: 25) */
  speed?: number;
  /** Height of the marquee container (default: '600px') */
  height?: string;
  /** Custom columns data if you want to pass it dynamically */
  columns?: ImageItem[][];
}

export const Gallery: React.FC<VerticalShowcaseProps> = ({
  speed = 25,
  height = '600px',
  columns = COLUMNS_DATA,
}) => {
  return (
    <div
      className="relative overflow-hidden w-full p-4"
      style={{ height }}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 z-10" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 z-10" />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-full">
        {columns.map((columnImages, colIndex) => {
          const isUp = colIndex % 2 === 0;
          const duplicatedImages = [...columnImages, ...columnImages];

          return (
            <div
              key={colIndex}
              className="group relative overflow-hidden h-full"
            >
              <div
                className={`flex flex-col will-change-transform ${
                  isUp ? 'animate-marquee-up' : 'animate-marquee-down'
                }`}
                style={{ '--marquee-duration': `${speed}s` } as React.CSSProperties}
              >
                {duplicatedImages.map((img, imgIndex) => (
                  <div key={`${img.id}-${imgIndex}`} className="w-full shrink-0 pb-4">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      height={600}
                      width={600}
                      className="h-auto w-full max-w-full rounded-xl object-cover shadow-md transition-transform duration-300 hover:scale-105"
                      loading="eager"
                    />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};