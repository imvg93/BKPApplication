import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { inspirationRooms } from '../data/inspiration';
import { SectionHeading } from '../components/common/SectionHeading';
import { Tag } from '../components/common/Tag';

const styles = ['All', 'Scandinavian', 'Japandi', 'Mid-Century', 'Contemporary', 'Classic'] as const;

export default function InspirationView() {
  const [activeStyle, setActiveStyle] = useState<(typeof styles)[number]>('All');

  const filteredRooms =
    activeStyle === 'All'
      ? inspirationRooms
      : inspirationRooms.filter((room) => room.style === activeStyle);

  return (
    <div className="py-8">
      <div className="px-5">
        <SectionHeading
          eyebrow="Lookbook"
          title="Inspiration"
          subtitle="Real rooms, styled by our design team. Find a look you love, then shop the style."
        />
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar px-5 pb-1 mb-8">
        {styles.map((style) => (
          <button
            key={style}
            onClick={() => setActiveStyle(style)}
            className={`shrink-0 px-4 py-2 text-xs font-medium transition-smooth border active:scale-95 ${
              activeStyle === style
                ? 'bg-charcoal text-ivory border-charcoal'
                : 'bg-transparent text-charcoal border-stone-300 hover:border-charcoal'
            }`}
          >
            {style}
          </button>
        ))}
      </div>

      <div className="px-5 space-y-8">
        {filteredRooms.map((room) => (
          <div key={room.id} className="group animate-fade-up">
            <div className="overflow-hidden bg-stone-100 aspect-[4/3] rounded-sm">
              <img
                src={room.imageUrl}
                alt={room.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="flex items-center justify-between mt-3">
              <div>
                <h3 className="font-display text-lg font-semibold">{room.title}</h3>
                <div className="mt-1.5">
                  <Tag>{room.style}</Tag>
                </div>
              </div>
              <Link
                to={`/shop?style=${encodeURIComponent(room.style)}`}
                className="flex items-center gap-1 text-xs font-medium text-charcoal hover:text-taupe-600 active:scale-95 transition-smooth"
              >
                Shop this style <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
