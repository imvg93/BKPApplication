export interface PlacedItem {
  id: string;
  type: 'sofa' | 'bed' | 'table' | 'chair';
  xPct: number;
  yPct: number;
  rotation: number;
}

export interface FurnitureTemplate {
  type: 'sofa' | 'bed' | 'table' | 'chair';
  label: string;
  widthCm: number;
  depthCm: number;
  heightCm: number;
}
