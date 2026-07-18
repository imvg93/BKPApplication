import { Link } from 'react-router-dom';
import { imgUrl } from '../../lib/images';

interface StyleCollectionCardProps {
  style: string;
  seed: string;
}

export function StyleCollectionCard({ style, seed }: StyleCollectionCardProps) {
  return (
    <Link
      to={`/shop?style=${style}`}
      className="group relative w-36 h-48 shrink-0 snap-start overflow-hidden rounded-sm active:scale-95 transition-smooth"
    >
      <img
        src={imgUrl(seed, 400, 400)}
        alt={style}
        className="w-full h-full object-cover group-hover:scale-105 transition-smooth duration-500"
      />
      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-smooth flex items-end justify-center pb-4">
        <h3 className="text-base font-display font-semibold text-ivory">{style}</h3>
      </div>
    </Link>
  );
}
