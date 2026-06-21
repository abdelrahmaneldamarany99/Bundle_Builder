import React from 'react';
import { useBundle } from '../context/BundleContext';
import type { Product, Variant } from '../context/BundleContext';

export const ReviewItemsPanel: React.FC = () => {
  const { steps, quantities, setQuantity } = useBundle();

  interface SelectedItem {
    product: Product;
    variant?: Variant;
    quantity: number;
    activePrice: number;
    basePrice: number;
  }

  const getSelectedItemsByCategory = () => {
    const groups: { [category: string]: SelectedItem[] } = {
      'CAMERAS': [],
      'SENSORS': [],
      'ACCESSORIES': [],
      'HOME MONITORING PLAN': [],
    };

    steps.forEach((step) => {
      step.products.forEach((product) => {
        if (product.variants && product.variants.length > 0) {
          product.variants.forEach((variant) => {
            const qty = quantities[`${product.id}_${variant.id}`] || 0;
            if (qty > 0) {
              groups[product.category].push({
                product,
                variant,
                quantity: qty,
                activePrice: product.price,
                basePrice: product.basePrice,
              });
            }
          });
        } else {
          const qty = quantities[product.id] || 0;
          if (qty > 0) {
            groups[product.category].push({
              product,
              quantity: qty,
              activePrice: product.price,
              basePrice: product.basePrice,
            });
          }
        }
      });
    });

    return groups;
  };

  const selectedGroups = getSelectedItemsByCategory();
  const hasSelections = Object.values(selectedGroups).some((arr) => arr.length > 0);

  const handleIncrement = (item: SelectedItem) => {
    const varId = item.variant?.id;
    const currentQty = quantities[varId ? `${item.product.id}_${varId}` : item.product.id] || 0;
    setQuantity(item.product.id, varId, currentQty + 1);
  };

  const handleDecrement = (item: SelectedItem) => {
    const varId = item.variant?.id;
    const currentQty = quantities[varId ? `${item.product.id}_${varId}` : item.product.id] || 0;
    setQuantity(item.product.id, varId, currentQty - 1);
  };

  const formatPriceLine = (active: number, base: number, qty: number, isPlan?: boolean) => {
    const totalAct = active * qty;
    const totalB = base * qty;
    const planSuffix = isPlan ? '/mo' : '';

    if (totalAct === 0) {
      return (
        <>
          <span className="review-item-compare-price">${totalB.toFixed(2)}{planSuffix}</span>
          <span className="review-item-price free">FREE</span>
        </>
      );
    }

    return (
      <>
        {totalB !== totalAct && (
          <span className="review-item-compare-price">${totalB.toFixed(2)}{planSuffix}</span>
        )}
        <span className={`review-item-price ${totalB !== totalAct ? 'purple' : ''}`}>
          ${totalAct.toFixed(2)}{planSuffix}
        </span>
      </>
    );
  };

  return (
    <div className="review-items-card" style={{backgroundColor:"#EDF4FF", borderRadius:"12px"}}>
      <div className="review-header-section">
        <span className="review-meta">REVIEW</span>
        <h2 className="review-title">Your security system</h2>
        <p className="review-subtitle">
          Review your personalized protection system designed to keep what matters most safe.
        </p>
      </div>

      <div className="review-items-container">
        {Object.entries(selectedGroups).map(([category, items]) => {
          if (items.length === 0) return null;
          return (
            <div key={category} className="review-category-group">
              <h4 className="review-category-title">{category}</h4>
              <div className="review-line-items">
                {items.map((item, idx) => {
                  const key = item.variant
                    ? `${item.product.id}_${item.variant.id}`
                    : item.product.id;
                  
                  const isRequired = item.product.isRequired;
                  const isPlan = item.product.isPlan;

                  return (
                    <div key={`${key}_${idx}`} className="review-line-item">
                      <div className="review-item-left">
                        <div className="review-item-thumb-wrapper">
                          <img
                            src={`/assets/${item.variant ? item.variant.image : item.product.image}`}
                            alt={item.product.title}
                            className="review-item-thumb"
                          />
                        </div>
                        <div className="review-item-info">
                          <span className="review-item-name">
                            {item.product.title}
                            {isRequired && ' (Required)'}
                          </span>
                          {item.variant && (
                            <span className="review-item-variant">{item.variant.name}</span>
                          )}
                        </div>
                      </div>

                      <div className="review-item-right">
                        {!isPlan && (
                          <div className="stepper-container" style={{ transform: 'scale(0.85)' }}>
                            <button
                              type="button"
                              className="stepper-btn minus"
                              onClick={() => handleDecrement(item)}
                              disabled={isRequired && item.quantity <= 1}
                            >
                              &minus;
                            </button>
                            <span className="stepper-count">{item.quantity}</span>
                            <button
                              type="button"
                              className="stepper-btn plus"
                              onClick={() => handleIncrement(item)}
                            >
                              &#43;
                            </button>
                          </div>
                        )}
                        <div className="review-item-price-block">
                          {formatPriceLine(item.activePrice, item.basePrice, item.quantity, isPlan)}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {!hasSelections && (
          <div className="empty-cart-message">
            Your cart is empty. Start selecting products below.
          </div>
        )}
      </div>
    </div>
  );
};
