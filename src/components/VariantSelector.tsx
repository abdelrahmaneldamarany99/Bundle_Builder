import React from 'react';
import type { Variant } from '../context/BundleContext';

interface VariantSelectorProps {
  variants: Variant[];
  activeVariantId: string;
  onChange: (variantId: string) => void;
}

export const VariantSelector: React.FC<VariantSelectorProps> = ({
  variants,
  activeVariantId,
  onChange,
}) => {
  return (
    <div className="variant-selector-wrapper" onClick={(e) => e.stopPropagation()}>
      <div className="variant-selector-label">Color:</div>
      <div className="variant-chips">
        {variants.map((v) => (
          <button
            key={v.id}
            type="button"
            className={`variant-chip ${v.id === activeVariantId ? 'active' : ''}`}
            onClick={() => onChange(v.id)}
            aria-label={`Select ${v.name} color`}
          >
            <img
              src={`/assets/${v.swatchImage}`}
              alt={`${v.name} swatch`}
              className="variant-swatch-img"
            />
            <span className="variant-chip-name">{v.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
