import React from "react";
import { useBundle } from "../context/BundleContext";

export const CheckoutSidebar: React.FC = () => {
  const { steps, quantities, saveConfiguration } = useBundle();

  const getTotals = () => {
    let totalBase = 0;
    let totalActive = 0;

    steps.forEach((step) => {
      step.products.forEach((product) => {
        if (product.variants && product.variants.length > 0) {
          product.variants.forEach((variant) => {
            const qty = quantities[`${product.id}_${variant.id}`] || 0;
            if (qty > 0) {
              totalBase += product.basePrice * qty;
              totalActive += product.price * qty;
            }
          });
        } else {
          const qty = quantities[product.id] || 0;
          if (qty > 0) {
            totalBase += product.basePrice * qty;
            totalActive += product.price * qty;
          }
        }
      });
    });

    return {
      base: totalBase,
      active: totalActive,
      savings: totalBase - totalActive,
    };
  };

  const { base, active, savings } = getTotals();

  const handleCheckout = () => {
    alert("Thank you for building your Wyze system! Checkout is disabled in this prototype.");
  };

  return (
    <div className="checkout-sidebar">
      <div className="cs-shipping-row">
        <div className="cs-shipping-left">
          <div className="cs-shipping-icon">
            <img src="/assets/Wyze Sense Keypad.png" alt="Fast Shipping" />
          </div>
          <span className="cs-shipping-label">Fast Shipping</span>
        </div>
        <div className="cs-shipping-price">
          <span className="cs-price-strike">$5.99</span>
          <span className="cs-price-free">FREE</span>
        </div>
      </div>

      <div className="cs-totals-section">
        <div className="cs-badge-totals-row">
          <div className="cs-badge-wrap">
            <img
              src="/assets/Satisfaction Badge-05 1.png"
              alt="100% Wyze Satisfaction Guarantee"
              className="cs-satisfaction-badge"
            />
          </div>
          <div className="cs-right-totals">
            <span className="cs-financing-pill">as low as $19.19/mo</span>
            <div className="cs-price-row">
              {base !== active && (
                <span className="cs-base-total">${base.toFixed(2)}</span>
              )}
              <span className="cs-active-total">${active.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {savings > 0 && (
          <div className="cs-savings-callout">
            Congrats! You&apos;re saving ${savings.toFixed(2)} on your security bundle!
          </div>
        )}

        <button type="button" className="cs-checkout-btn" onClick={handleCheckout}>
          Checkout
        </button>

        <button type="button" className="cs-save-btn" onClick={saveConfiguration}>
          Save my system for later
        </button>
      </div>
    </div>
  );
};
