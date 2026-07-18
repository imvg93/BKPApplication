import { Designer } from '../types/designer';
import { imgUrl } from '../lib/images';

export const designers: Designer[] = [
  {
    id: 'maya-chen',
    name: 'Maya Chen',
    specialization: 'Japandi & small spaces',
    rating: 4.9,
    fee: 36000,
    portraitUrl: imgUrl('bkp-designer-01', 400, 400),
    portfolioImages: [
      imgUrl('bkp-insp-02', 600, 400),
      imgUrl('bkp-insp-03', 600, 400),
      imgUrl('bkp-insp-04', 600, 400),
    ],
  },
  {
    id: 'lars-erik',
    name: 'Lars Erik Larson',
    specialization: 'Scandinavian minimalism',
    rating: 4.8,
    fee: 40000,
    portraitUrl: imgUrl('bkp-designer-02', 400, 400),
    portfolioImages: [
      imgUrl('bkp-insp-01', 600, 400),
      imgUrl('bkp-insp-05', 600, 400),
      imgUrl('bkp-insp-06', 600, 400),
    ],
  },
  {
    id: 'sophia-wright',
    name: 'Sophia Wright',
    specialization: 'Mid-century modern & color',
    rating: 4.7,
    fee: 44000,
    portraitUrl: imgUrl('bkp-designer-03', 400, 400),
    portfolioImages: [
      imgUrl('bkp-insp-03', 600, 400),
      imgUrl('bkp-insp-04', 600, 400),
      imgUrl('bkp-insp-07', 600, 400),
    ],
  },
  {
    id: 'antoine-dubois',
    name: 'Antoine Dubois',
    specialization: 'Classic European elegance',
    rating: 4.9,
    fee: 48000,
    portraitUrl: imgUrl('bkp-designer-04', 400, 400),
    portfolioImages: [
      imgUrl('bkp-insp-05', 600, 400),
      imgUrl('bkp-insp-06', 600, 400),
      imgUrl('bkp-insp-08', 600, 400),
    ],
  },
];
