import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { designers } from '../data/designers';
import { SectionHeading } from '../components/common/SectionHeading';
import { StarRating } from '../components/common/StarRating';
import { Button } from '../components/common/Button';
import { formatUSD } from '../lib/currency';

export default function DesignStudioView() {
  const [bookedId, setBookedId] = useState<string | null>(null);

  const bookedDesigner = designers.find((d) => d.id === bookedId);

  return (
    <div className="px-5 py-8">
      <SectionHeading
        eyebrow="Design Studio"
        title="Work With a Designer"
        subtitle="Book a one-on-one consultation with an in-house designer to plan your space and pull the look together."
      />

      {bookedDesigner && (
        <div className="flex items-start gap-3 bg-stone-100 border border-stone-300 px-4 py-3.5 mb-8 animate-fade-in">
          <CheckCircle2 size={18} className="text-charcoal flex-shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed">
            Consultation requested with{' '}
            <span className="font-semibold">{bookedDesigner.name}</span>. Our studio
            team will email you within 24 hours to schedule. (Demo — no booking is made.)
          </p>
        </div>
      )}

      <div className="space-y-6">
        {designers.map((designer) => (
          <div
            key={designer.id}
            className="border border-stone-300 bg-ivory p-5 animate-fade-up rounded-sm"
          >
            <div className="flex items-start gap-4">
              <img
                src={designer.portraitUrl}
                alt={designer.name}
                className="w-16 h-16 object-cover rounded-full bg-stone-100 flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-display text-lg font-semibold">{designer.name}</h3>
                <p className="text-taupe-600 text-xs mt-0.5">{designer.specialization}</p>
                <div className="mt-2">
                  <StarRating rating={designer.rating} size="sm" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-4">
              {designer.portfolioImages.map((image, i) => (
                <img
                  key={i}
                  src={image}
                  alt={`${designer.name} portfolio ${i + 1}`}
                  loading="lazy"
                  className="w-full aspect-[3/2] object-cover bg-stone-100 rounded-sm"
                />
              ))}
            </div>

            <div className="flex items-center justify-between mt-5">
              <div>
                <p className="text-[10px] uppercase tracking-eyebrow text-taupe-600">Consultation</p>
                <p className="font-semibold">{formatUSD(designer.fee)}</p>
              </div>
              <Button
                variant={bookedId === designer.id ? 'secondary' : 'primary'}
                size="sm"
                onClick={() => setBookedId(designer.id)}
                disabled={bookedId === designer.id}
                className="active:scale-95"
              >
                {bookedId === designer.id ? 'Requested' : 'Book Consultation'}
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-stone-100 py-10 px-6 rounded-sm">
        <h3 className="font-display text-xl font-semibold mb-6 text-center">How it works</h3>
        <div className="space-y-6">
          {[
            { step: '01', title: 'Book a consultation', text: 'Choose a designer whose style speaks to you and request a session.' },
            { step: '02', title: 'Share your space', text: 'Send photos, measurements, and your wishlist ahead of the call.' },
            { step: '03', title: 'Get your plan', text: 'Receive a tailored room plan with curated pieces from our collection.' },
          ].map((item) => (
            <div key={item.step} className="flex gap-4">
              <p className="eyebrow pt-0.5">{item.step}</p>
              <div>
                <h4 className="font-display text-base font-semibold mb-1">{item.title}</h4>
                <p className="text-xs text-taupe-600 leading-relaxed">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
