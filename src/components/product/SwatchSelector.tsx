import { Swatch } from '../../types/product';

interface SwatchSelectorProps {
  swatches: Swatch[];
  selected: string;
  onSelect: (swatchName: string) => void;
}

export function SwatchSelector({ swatches, selected, onSelect }: SwatchSelectorProps) {
  if (swatches.length === 0) return null;

  return (
    <div>
      <p className="text-sm font-semibold text-taupe-600 mb-3 uppercase tracking-wider">
        Available Colors
      </p>
      <div className="flex gap-3">
        {swatches.map((swatch) => (
          <button
            key={swatch.name}
            onClick={() => onSelect(swatch.name)}
            className={`flex flex-col items-center gap-2 transition-smooth ${
              selected === swatch.name ? 'opacity-100' : 'opacity-60 hover:opacity-80'
            }`}
          >
            <div
              className={`w-12 h-12 rounded-full border-2 ${
                selected === swatch.name ? 'border-charcoal' : 'border-stone-300'
              }`}
              style={{ backgroundColor: swatch.hex }}
              title={swatch.name}
            />
            <span className="text-xs text-center font-medium">{swatch.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
