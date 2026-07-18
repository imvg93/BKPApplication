import { Link } from 'react-router-dom';
import { Button } from '../common/Button';
import { imgUrl } from '../../lib/images';

export function Hero() {
  return (
    <div className="relative w-full h-[440px] bg-stone-100 overflow-hidden">
      <img
        src={imgUrl('bkp-hero-main', 800, 1000)}
        alt="BKP Homes Hero"
        className="w-full h-full object-cover animate-fade-in"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-black/10 flex flex-col items-center justify-end text-ivory px-6 pb-10 text-center">
        <h1 className="text-3xl font-display font-semibold mb-3 animate-reveal stagger-1">
          Furniture for the way you live
        </h1>
        <p className="text-sm mb-6 max-w-xs animate-reveal stagger-2">
          Carefully curated pieces that blend craftsmanship, design, and timeless elegance.
        </p>
        <Link to="/shop" className="animate-reveal stagger-3">
          <Button size="md">Explore Collections</Button>
        </Link>
      </div>
    </div>
  );
}
