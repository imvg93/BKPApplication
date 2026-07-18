import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { products } from '../../data/products';
import { SectionHeading } from '../common/SectionHeading';
import { PriceTag } from '../common/PriceTag';

export function FeaturedCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const featured = products.slice(0, 6);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featured.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [featured.length]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + featured.length) % featured.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % featured.length);
  };

  return (
    <section className="py-10 bg-stone-100">
      <div className="px-5">
        <SectionHeading eyebrow="FEATURED SELECTION" title="Discover Our Latest" />
      </div>

      <div className="relative h-[430px] overflow-hidden mx-5 rounded-sm">
        <div className="flex h-full">
          {featured.map((item, index) => (
            <div
              key={item.id}
              className="min-w-full h-full flex flex-col bg-ivory"
              style={{
                transform: `translateX(${(index - currentIndex) * 100}%)`,
                transition: 'transform 0.5s ease-out',
              }}
            >
              <img
                src={item.imageUrl}
                alt={item.name}
                className="w-full h-56 object-cover flex-shrink-0"
              />
              <div className="flex flex-col flex-1 p-5">
                <p className="eyebrow mb-1.5">{item.category.toUpperCase()}</p>
                <h3 className="text-xl font-display font-semibold mb-2">{item.name}</h3>
                <PriceTag price={item.price} size="md" />
                <p className="text-taupe-600 mt-2 mb-4 text-xs leading-relaxed line-clamp-2">
                  {item.description}
                </p>
                <Link
                  to={`/product/${item.id}`}
                  className="mt-auto inline-block w-fit px-5 py-2.5 text-sm bg-charcoal text-ivory rounded-none active:scale-95 hover:bg-charcoal-700 transition-smooth"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={goToPrevious}
          className="absolute left-2 top-24 z-10 bg-ivory/90 p-1.5 active:scale-90 transition-smooth"
          aria-label="Previous"
        >
          <ChevronLeft size={20} className="text-charcoal" />
        </button>

        <button
          onClick={goToNext}
          className="absolute right-2 top-24 z-10 bg-ivory/90 p-1.5 active:scale-90 transition-smooth"
          aria-label="Next"
        >
          <ChevronRight size={20} className="text-charcoal" />
        </button>
      </div>

      <div className="flex justify-center gap-2 mt-5">
        {featured.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-1.5 rounded-full transition-smooth ${
              index === currentIndex
                ? 'w-6 bg-charcoal'
                : 'w-1.5 bg-stone-300 hover:bg-taupe-400'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
