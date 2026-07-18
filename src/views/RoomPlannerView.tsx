import React, { useRef, useState } from 'react';
import { RotateCw, Trash2, Sofa, BedDouble, Table2, Armchair, Plus } from 'lucide-react';
import { PlacedItem, FurnitureTemplate } from '../types/room-planner';
import { SectionHeading } from '../components/common/SectionHeading';
import { Button } from '../components/common/Button';

const ROOM_WIDTH_CM = 500;
const ROOM_DEPTH_CM = 400;

const furnitureTemplates: FurnitureTemplate[] = [
  { type: 'sofa', label: 'Sofa', widthCm: 220, depthCm: 95, heightCm: 82 },
  { type: 'bed', label: 'Bed', widthCm: 180, depthCm: 200, heightCm: 95 },
  { type: 'table', label: 'Table', widthCm: 160, depthCm: 90, heightCm: 75 },
  { type: 'chair', label: 'Chair', widthCm: 75, depthCm: 80, heightCm: 78 },
];

const templateIcons = {
  sofa: Sofa,
  bed: BedDouble,
  table: Table2,
  chair: Armchair,
};

export default function RoomPlannerView() {
  const [items, setItems] = useState<PlacedItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const dragState = useRef<{ id: string; offsetXPct: number; offsetYPct: number } | null>(null);
  const nextId = useRef(1);

  const addItem = (type: FurnitureTemplate['type']) => {
    const id = `item-${nextId.current++}`;
    setItems((prev) => [
      ...prev,
      { id, type, xPct: 40 + Math.random() * 20, yPct: 40 + Math.random() * 20, rotation: 0 },
    ]);
    setSelectedId(id);
  };

  const rotateSelected = () => {
    if (!selectedId) return;
    setItems((prev) =>
      prev.map((item) =>
        item.id === selectedId ? { ...item, rotation: (item.rotation + 45) % 360 } : item
      )
    );
  };

  const removeSelected = () => {
    if (!selectedId) return;
    setItems((prev) => prev.filter((item) => item.id !== selectedId));
    setSelectedId(null);
  };

  const clearRoom = () => {
    setItems([]);
    setSelectedId(null);
  };

  const toCanvasPct = (e: React.PointerEvent) => {
    const rect = canvasRef.current!.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    };
  };

  const handleItemPointerDown = (e: React.PointerEvent, item: PlacedItem) => {
    e.preventDefault();
    setSelectedId(item.id);
    const point = toCanvasPct(e);
    dragState.current = {
      id: item.id,
      offsetXPct: point.x - item.xPct,
      offsetYPct: point.y - item.yPct,
    };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handleItemPointerMove = (e: React.PointerEvent) => {
    const drag = dragState.current;
    if (!drag) return;
    const point = toCanvasPct(e);
    const x = Math.min(100, Math.max(0, point.x - drag.offsetXPct));
    const y = Math.min(100, Math.max(0, point.y - drag.offsetYPct));
    setItems((prev) =>
      prev.map((item) => (item.id === drag.id ? { ...item, xPct: x, yPct: y } : item))
    );
  };

  const handleItemPointerUp = () => {
    dragState.current = null;
  };

  const selectedItem = items.find((item) => item.id === selectedId);
  const selectedTemplate = selectedItem
    ? furnitureTemplates.find((t) => t.type === selectedItem.type)
    : undefined;

  return (
    <div className="py-8">
      <div className="px-5">
        <SectionHeading
          eyebrow="Plan Your Space"
          title="Room Planner"
          subtitle={`A ${ROOM_WIDTH_CM / 100}m × ${ROOM_DEPTH_CM / 100}m floor plan. Add furniture, drag it into place, rotate to fit.`}
        />
      </div>

      {/* Furniture palette */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar px-5 pb-1 mb-4">
        {furnitureTemplates.map((template) => {
          const Icon = templateIcons[template.type];
          return (
            <button
              key={template.type}
              onClick={() => addItem(template.type)}
              className="shrink-0 flex items-center gap-2 border border-stone-300 pl-3 pr-4 py-2.5 hover:border-charcoal hover:bg-stone-100 active:scale-95 transition-smooth"
            >
              <Plus size={13} className="text-taupe-600" />
              <Icon size={18} className="text-charcoal" />
              <span className="text-left">
                <span className="block text-xs font-medium leading-none">{template.label}</span>
                <span className="block text-[10px] text-taupe-600 mt-0.5">
                  {template.widthCm}×{template.depthCm} cm
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Floor plan canvas */}
      <div className="px-5">
        <div
          ref={canvasRef}
          onPointerDown={(e) => {
            if (e.target === canvasRef.current) setSelectedId(null);
          }}
          className="relative w-full bg-stone-100 border-2 border-charcoal overflow-hidden select-none touch-none"
          style={{
            aspectRatio: `${ROOM_WIDTH_CM} / ${ROOM_DEPTH_CM}`,
            backgroundImage:
              'linear-gradient(to right, rgba(179,161,144,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(179,161,144,0.25) 1px, transparent 1px)',
            backgroundSize: '10% 12.5%',
          }}
        >
          {items.length === 0 && (
            <p className="absolute inset-0 flex items-center justify-center text-taupe-400 text-xs px-8 text-center pointer-events-none">
              Tap a furniture type above, then drag it into place.
            </p>
          )}

          {items.map((item) => {
            const template = furnitureTemplates.find((t) => t.type === item.type)!;
            const Icon = templateIcons[item.type];
            const widthPct = (template.widthCm / ROOM_WIDTH_CM) * 100;
            const heightPct = (template.depthCm / ROOM_DEPTH_CM) * 100;
            const isSelected = item.id === selectedId;
            return (
              <div
                key={item.id}
                onPointerDown={(e) => handleItemPointerDown(e, item)}
                onPointerMove={handleItemPointerMove}
                onPointerUp={handleItemPointerUp}
                className={`absolute flex flex-col items-center justify-center gap-0.5 cursor-grab active:cursor-grabbing border transition-colors ${
                  isSelected
                    ? 'bg-charcoal text-ivory border-charcoal z-10'
                    : 'bg-ivory text-charcoal border-taupe-400 hover:border-charcoal'
                }`}
                style={{
                  width: `${widthPct}%`,
                  height: `${heightPct}%`,
                  left: `${item.xPct}%`,
                  top: `${item.yPct}%`,
                  transform: `translate(-50%, -50%) rotate(${item.rotation}deg)`,
                }}
              >
                <Icon size={16} />
                <span className="text-[9px] font-medium leading-none">{template.label}</span>
              </div>
            );
          })}
        </div>

        <p className="text-[10px] text-taupe-600 mt-2">
          Furniture is drawn to scale. Grid squares are 50 cm.
        </p>
      </div>

      {/* Selection controls */}
      <div className="px-5 mt-5">
        <div className="border border-stone-300 p-4 rounded-sm">
          {selectedItem && selectedTemplate ? (
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs min-w-0">
                <span className="font-semibold text-sm">{selectedTemplate.label}</span>
                <span className="block text-taupe-600 mt-0.5">
                  {selectedTemplate.widthCm}W × {selectedTemplate.depthCm}D cm · {selectedItem.rotation}°
                </span>
              </p>
              <div className="flex gap-2 flex-shrink-0">
                <Button variant="secondary" size="sm" onClick={rotateSelected} className="active:scale-95">
                  <span className="flex items-center gap-1.5">
                    <RotateCw size={13} /> Rotate
                  </span>
                </Button>
                <Button variant="secondary" size="sm" onClick={removeSelected} className="active:scale-95">
                  <span className="flex items-center gap-1.5">
                    <Trash2 size={13} /> Remove
                  </span>
                </Button>
              </div>
            </div>
          ) : (
            <p className="text-xs text-taupe-600 text-center">
              Tap an item on the floor plan to select it.
            </p>
          )}
        </div>

        {items.length > 0 && (
          <button
            onClick={clearRoom}
            className="mt-3 text-xs text-taupe-600 underline hover:text-charcoal transition-smooth"
          >
            Clear room
          </button>
        )}
      </div>
    </div>
  );
}
