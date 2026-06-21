import React from 'react';
import { useBundle } from '../context/BundleContext';

export const CheckoutPanel: React.FC = () => {
  const { steps, quantities, saveConfiguration } = useBundle();

  // Helper to calculate totals based on active selections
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
    alert('Thank you for trying the Wyze Bundle Builder! Checkout is disabled in this demo.');
  };

  return (
    <div className="checkout-summary-card" style={{backgroundColor:"#EDF4FF", marginTop:"-34px"}}>
      <div className="checkout-shipping-row">
        <div className="shipping-info">
          <div className="shipping-icon-container">
            <img src="/assets/Wyze Sense Keypad.png" alt="Fast Shipping" />
          </div>
          <span className="shipping-text">Fast Shipping</span>
        </div>
        <div className="shipping-price">
          <span className="shipping-base-price">$5.99</span>
          <span className="shipping-active-price">FREE</span>
        </div>
      </div>

      <div className="checkout-footer-details">
        <div className="checkout-badge-row">
          <div className="satisfaction-badge-container">
            <img
              src="/assets/Satisfaction Badge-05 1.png"
              alt="100% Wyze Satisfaction Guarantee"
              className="satisfaction-badge"
            />
          </div>
          <div className="pricing-and-financing-container">
            <div className="financing-pill">as low as $19.19/mo</div>
            <div className="pricing-row">
              {base !== active && (
                <span className="pricing-base-total">${base.toFixed(2)}</span>
              )}
              <span className="pricing-active-total">${active.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {savings > 0 && (
          <div className="checkout-savings-callout">
            Congrats! You’re saving ${savings.toFixed(2)} on your security bundle!
          </div>
        )}

        <button type="button" className="checkout-action-btn" onClick={handleCheckout}>
          Checkout
        </button>

        <button type="button" className="save-later-btn" onClick={saveConfiguration}>
          Save my system for later
        </button>
      </div>
    </div>
  );
};
