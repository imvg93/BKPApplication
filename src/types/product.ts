export interface Swatch {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'sofa' | 'lounge-chair' | 'dining-table' | 'bed' | 'lighting' | 'rug';
  style: ('Scandinavian' | 'Japandi' | 'Mid-Century' | 'Contemporary' | 'Classic')[];
  price: number;
  material: string[];
  dimensionsCm: { w: number; d: number; h: number };
  dimensionsIn: { w: number; d: number; h: number };
  imageUrl: string;
  galleryImages: string[];
  swatches: Swatch[];
  description: string;
}
