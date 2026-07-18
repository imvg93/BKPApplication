import { SectionHeading } from '../common/SectionHeading';
import { StyleCollectionCard } from './StyleCollectionCard';

export function ShopByRoomRow() {
  const styles = [
    { name: 'Scandinavian', seed: 'bkp-insp-01' },
    { name: 'Japandi', seed: 'bkp-insp-02' },
    { name: 'Mid-Century', seed: 'bkp-insp-03' },
    { name: 'Contemporary', seed: 'bkp-insp-04' },
    { name: 'Classic', seed: 'bkp-insp-05' },
  ];

  return (
    <section className="py-10">
      <div className="px-5">
        <SectionHeading
          eyebrow="CURATED COLLECTIONS"
          title="Shop by Style"
          subtitle="Thoughtfully assembled collections, each with its own distinct aesthetic."
        />
      </div>
      <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory px-5 pb-1">
        {styles.map((style) => (
          <StyleCollectionCard key={style.name} style={style.name} seed={style.seed} />
        ))}
      </div>
    </section>
  );
}
