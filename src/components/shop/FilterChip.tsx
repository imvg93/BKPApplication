import { X } from 'lucide-react';

interface FilterChipProps {
  label: string;
  onRemove: () => void;
}

export function FilterChip({ label, onRemove }: FilterChipProps) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 bg-charcoal text-ivory rounded-full text-sm font-medium">
      <span>{label}</span>
      <button onClick={onRemove} className="hover:opacity-70 transition-smooth">
        <X size={14} />
      </button>
    </div>
  );
}
