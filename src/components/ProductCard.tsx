import React from 'react';
import { useBundle } from '../context/BundleContext';
import type { Product } from '../context/BundleContext';
import { VariantSelector } from './VariantSelector';
import { QuantityStepper } from './QuantityStepper';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const {
    getQuantity,
    setQuantity,
    activeVariants,
    setActiveVariant,
    isProductSelected,
  } = useBundle();

  const hasVariants = !!(product.variants && product.variants.length > 0);
  const activeVariantId = activeVariants[product.id] || (hasVariants ? product.variants![0].id : undefined);

  // Active quantity is bound to the currently selected variant (or the product itself if no variants)
  const quantity = getQuantity(product.id, activeVariantId);
  const isSelected = isProductSelected(product.id);

  // Get active image
  let displayImage = product.image || '';
  if (hasVariants && activeVariantId) {
    const activeVariant = product.variants?.find((v) => v.id === activeVariantId);
    if (activeVariant) {
      displayImage = activeVariant.image;
    }
  }

  const handleIncrement = () => {
    setQuantity(product.id, activeVariantId, quantity + 1);
  };

  const handleDecrement = () => {
    setQuantity(product.id, activeVariantId, quantity - 1);
  };

  const formatPrice = (price: number) => {
    if (price === 0) return 'FREE';
    return `$${price.toFixed(2)}`;
  };

  return (
    <div className={`product-card ${isSelected ? 'selected' : ''}`}>
      {product.badge && <div className="discount-badge">{product.badge}</div>}

      <div className="product-image-container">
        <img
          src={`/assets/${displayImage}`}
          alt={product.title}
          className="product-image"
          loading="lazy"
        />
      </div>

      <div className="product-info">
        <h3 className="product-card-title">{product.title}</h3>
        <p className="product-card-desc">{product.description}</p>
        
        <a href={product.learnMoreUrl || '#'} className="learn-more-link" onClick={(e) => e.preventDefault()}>
          Learn More
        </a>

        {hasVariants && product.variants && activeVariantId && (
          <VariantSelector
            variants={product.variants}
            activeVariantId={activeVariantId}
            onChange={(variantId) => setActiveVariant(product.id, variantId)}
          />
        )}
      </div>

      <div className="product-card-footer">
        <div className="product-price-block">
          {product.basePrice !== product.price && (
            <span className="compare-price">${product.basePrice.toFixed(2)}</span>
          )}
          <span className={`active-price ${product.price === 0 ? 'free' : ''}`}>
            {formatPrice(product.price)}
            {product.isPlan && <span style={{ fontSize: '0.8rem', fontWeight: 'normal', color: 'var(--color-text-light)' }}>/mo</span>}
          </span>
        </div>

        {product.isPlan ? (
          <button
            type="button"
            className="btn-primary"
            style={{
              padding: '8px 16px',
              fontSize: '0.85rem',
              backgroundColor: isSelected ? 'var(--color-primary-light)' : 'var(--color-primary)',
              color: isSelected ? 'var(--color-primary)' : 'white',
              border: isSelected ? '1px solid var(--color-primary)' : 'none',
            }}
            onClick={() => setQuantity(product.id, undefined, isSelected ? 0 : 1)}
          >
            {isSelected ? '✓ Selected' : 'Add plan'}
          </button>
        ) : (
          <QuantityStepper
            quantity={quantity}
            onIncrement={handleIncrement}
            onDecrement={handleDecrement}
            min={product.isRequired ? 1 : 0}
          />
        )}
      </div>
    </div>
  );
};
