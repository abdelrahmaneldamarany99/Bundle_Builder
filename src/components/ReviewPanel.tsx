import React from "react";
import { useBundle } from "../context/BundleContext";
import type { Product, Variant } from "../context/BundleContext";
import { QuantityStepper } from "./QuantityStepper";

export const ReviewPanel: React.FC = () => {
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
      CAMERAS: [],
      SENSORS: [],
      ACCESSORIES: [],
      "HOME MONITORING PLAN": [],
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

  const renderPriceLine = (active: number, base: number, qty: number, isPlan?: boolean) => {
    const totalAct = active * qty;
    const totalBase = base * qty;
    const suffix = isPlan ? "/mo" : "";

    if (totalAct === 0) {
      return (
        <>
          <span className="rp-compare-price">${totalBase.toFixed(2)}{suffix}</span>
          <span className="rp-price free">FREE</span>
        </>
      );
    }

    return (
      <>
        {totalBase !== totalAct && (
          <span className="rp-compare-price">${totalBase.toFixed(2)}{suffix}</span>
        )}
        <span className={`rp-price ${totalBase !== totalAct ? "purple" : ""}`}>
          ${totalAct.toFixed(2)}{suffix}
        </span>
      </>
    );
  };

  return (
    <div className="review-panel">
      <div className="rp-header">
        <p className="rp-label">REVIEW</p>
        <h2 className="rp-title">Your security system</h2>
        <p className="rp-subtitle">
          Review your personalized protection system designed to keep what matters most safe.
        </p>
      </div>

      <div className="rp-items">
        {Object.entries(selectedGroups).map(([category, items]) => {
          if (items.length === 0) return null;
          return (
            <div key={category} className="rp-category-group">
              <h4 className="rp-category-title">{category}</h4>
              <div className="rp-line-items">
                {items.map((item, idx) => {
                  const key = item.variant
                    ? `${item.product.id}_${item.variant.id}`
                    : item.product.id;
                  const isRequired = item.product.isRequired;
                  const isPlan = item.product.isPlan;

                  return (
                    <div key={`${key}_${idx}`} className="rp-line-item">
                      <div className="rp-item-left">
                        <div className="rp-thumb-wrapper">
                          <img
                            src={`/assets/${item.variant ? item.variant.image : item.product.image}`}
                            alt={item.product.title}
                            className="rp-thumb"
                          />
                        </div>
                        <div className="rp-item-info">
                          <span className="rp-item-name">
                            {item.product.title}
                            {isRequired && " (Required)"}
                          </span>
                          {item.variant && (
                            <span className="rp-item-variant">{item.variant.name}</span>
                          )}
                        </div>
                      </div>

                      <div className="rp-item-right">
                        {!isPlan && (
                          <QuantityStepper
                            quantity={item.quantity}
                            onIncrement={() => handleIncrement(item)}
                            onDecrement={() => handleDecrement(item)}
                            min={isRequired ? 1 : 0}
                            compact
                          />
                        )}
                        <div className="rp-price-block">
                          {renderPriceLine(item.activePrice, item.basePrice, item.quantity, isPlan)}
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
          <p className="rp-empty">Your cart is empty. Start selecting products on the left.</p>
        )}
      </div>
    </div>
  );
};
