import { Link } from 'react-router-dom';
import { Palette, PencilRuler, ArrowRight } from 'lucide-react';
import { Hero } from '../components/home/Hero';
import { ShopByRoomRow } from '../components/home/ShopByRoomRow';
import { FeaturedCarousel } from '../components/home/FeaturedCarousel';
import { Footer } from '../components/layout/Footer';

const services = [
  {
    to: '/design-studio',
    icon: Palette,
    title: 'Design Studio',
    text: 'Book a one-on-one session with an interior designer.',
  },
  {
    to: '/room-planner',
    icon: PencilRuler,
    title: 'Room Planner',
    text: 'Sketch your floor plan and arrange furniture to scale.',
  },
];

export default function HomeView() {
  return (
    <div>
      <Hero />
      <ShopByRoomRow />
      <FeaturedCarousel />

      <section className="px-5 py-10">
        <p className="eyebrow mb-2 text-center">SERVICES</p>
        <h2 className="text-2xl font-display font-semibold mb-6 text-center">
          Beyond Furniture
        </h2>
        <div className="space-y-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.to}
                to={service.to}
                className="flex items-center gap-4 border border-stone-300 bg-ivory p-5 active:scale-[0.98] hover:border-charcoal transition-smooth"
              >
                <span className="flex items-center justify-center w-11 h-11 rounded-full bg-stone-100 flex-shrink-0">
                  <Icon size={20} className="text-charcoal" />
                </span>
                <span className="flex-1">
                  <span className="block font-display font-semibold">{service.title}</span>
                  <span className="block text-xs text-taupe-600 mt-0.5">{service.text}</span>
                </span>
                <ArrowRight size={18} className="text-taupe-600 flex-shrink-0" />
              </Link>
            );
          })}
        </div>
      </section>

      <Footer />
    </div>
  );
}
