import { X } from 'lucide-react';
import { imgUrl } from '../../lib/images';

interface ARPreviewProps {
  productImage: string;
  productName: string;
  category: string;
  onClose: () => void;
}

export function ARPreview({
  productImage,
  productName,
  category,
  onClose,
}: ARPreviewProps) {
  const scaleHints: Record<string, string> = {
    sofa: 'w-[70%]',
    'lounge-chair': 'w-[45%]',
    'dining-table': 'w-[60%]',
    bed: 'w-[75%]',
    lighting: 'w-[20%]',
    rug: 'w-[85%]',
  };

  const scale = scaleHints[category] || 'w-[50%]';

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-ivory rounded-sm w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-stone-300">
          <h3 className="font-display text-xl font-semibold">{productName} in Your Room</h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-stone-100 transition-smooth"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 relative overflow-hidden bg-stone-100">
          <img
            src={imgUrl('bkp-room-ar-bg', 1200, 900)}
            alt="Room background"
            className="w-full h-full object-cover"
          />
          <img
            src={productImage}
            alt={productName}
            className={`absolute bottom-[12%] left-1/2 -translate-x-1/2 ${scale} drop-shadow-xl`}
            style={{
              filter: 'drop-shadow(0 18px 24px rgba(0, 0, 0, 0.35))',
            }}
          />
          <div
            className="absolute bottom-[5%] left-1/2 -translate-x-1/2 w-[75%] h-12 bg-black/20 blur-2xl"
          />
        </div>

        <div className="p-4 bg-stone-100 text-center text-sm text-taupe-600">
          <p>This is a preview of how the product might look in your space.</p>
        </div>
      </div>
    </div>
  );
}
