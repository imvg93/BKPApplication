import { forwardRef, useState } from 'react';

interface ImageWithSkeletonProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  loading?: 'lazy' | 'eager';
}

export const ImageWithSkeleton = forwardRef<HTMLImageElement, ImageWithSkeletonProps>(
  function ImageWithSkeleton(
    { src, alt, className = '', wrapperClassName = '', loading = 'lazy' },
    ref
  ) {
    const [loaded, setLoaded] = useState(false);

    return (
      <div className={`relative overflow-hidden ${wrapperClassName}`}>
        {!loaded && <div className="absolute inset-0 skeleton-shimmer" />}
        <img
          ref={ref}
          src={src}
          alt={alt}
          loading={loading}
          onLoad={() => setLoaded(true)}
          className={`${className} transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
    );
  }
);
