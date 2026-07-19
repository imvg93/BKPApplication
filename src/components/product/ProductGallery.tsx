import { useState, RefObject } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithSkeleton } from '../common/ImageWithSkeleton';

interface ProductGalleryProps {
  images: string[];
  productName: string;
  mainImageRef?: RefObject<HTMLImageElement | null>;
}

export function ProductGallery({ images, productName, mainImageRef }: ProductGalleryProps) {
  const [mainIndex, setMainIndex] = useState(0);

  const goToPrevious = () => {
    setMainIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToNext = () => {
    setMainIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="space-y-4">
      <div className="relative bg-stone-100 aspect-square overflow-hidden rounded-sm group">
        <ImageWithSkeleton
          ref={mainImageRef}
          src={images[mainIndex]}
          alt={productName}
          wrapperClassName="w-full h-full"
          className="w-full h-full object-cover"
          loading="eager"
        />
        {images.length > 1 && (
          <>
            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-ivory/90 p-2 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-ivory/90 p-2 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex gap-2">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setMainIndex(index)}
              className={`w-16 h-16 rounded-sm overflow-hidden border-2 transition-smooth ${
                index === mainIndex ? 'border-charcoal' : 'border-stone-300 hover:border-taupe-400'
              }`}
            >
              <img src={image} alt={`${productName} ${index + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
