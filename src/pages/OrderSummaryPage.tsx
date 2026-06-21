import React from "react";
import { useBundle } from "../context/BundleContext";
import { AccordionStep } from "../components/AccordionStep";
import { ReviewItemsPanel } from "../components/ReviewItemsPanel";

export const OrderSummaryPage: React.FC = () => {
  const { steps, quantities, saveConfiguration, toastMessage } = useBundle();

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
    alert(
      "Thank you for trying the Wyze Bundle Builder! Checkout is disabled in this demo."
    );
  };

  return (
    <div className="osp-page">
      <div className="summary-page">
        <div
          className="sp-builder-section"
          style={{
            backgroundColor: "white",
            borderWidth: "medium",
            borderStyle: "none",
            borderColor: "currentcolor",
            borderImage: "initial",
            boxShadow: "none",
            borderRadius: "12px",
            marginTop: "40px",
          }}
        >
          <div className="sp-accordion-list">
            {steps.map((step) => (
              <AccordionStep key={step.id} step={step} />
            ))}
          </div>
        </div>

        <div
          style={{ display: "flex", gap: "24px", backgroundColor: "#EDF4FF" }}
        >
          <ReviewItemsPanel />

          <div
            className="checkout-summary-card"
            style={{ borderRadius: "12px" }}
          >
            <div className="checkout-footer-details">
              <div className="checkout-badge-row">
                <div className="satisfaction-badge-container">
                  <img
                    src="/assets/Satisfaction Badge-05 2.png"
                    alt="100% Wyze Satisfaction Guarantee"
                    className="satisfaction-badge"
                  />
                </div>
                <div>
                  <h5 className="pricing-header">30-day hassle-free returns</h5>
                  <p className="text-gray-500">
                    If you're not totally in love with the product, we will
                    refund you 100%.
                  </p>
                </div>
              </div>

              <div className="pricing-and-financing-container">
                <div className="financing-pill">as low as $19.19/mo</div>
                <div>
                  {base !== active && (
                    <span
                      className="pricing-base-total"
                      style={{ marginRight: "12px" }}
                    >
                      ${base.toFixed(2)}
                    </span>
                  )}
                  <span className="pricing-active-total">
                    ${active.toFixed(2)}
                  </span>
                </div>
              </div>
              {savings > 0 && (
                <div className="checkout-savings-callout">
                  Congrats! You’re saving ${savings.toFixed(2)} on your security
                  bundle!
                </div>
              )}
              <button
                type="button"
                className="checkout-action-btn"
                onClick={handleCheckout}
              >
                Checkout
              </button>

              <button
                type="button"
                className="save-later-btn"
                onClick={saveConfiguration}
              >
                Save my system for later
              </button>
            </div>
          </div>
        </div>

        {toastMessage && (
          <div className="saved-toast" role="status">
            {toastMessage}
          </div>
        )}
      </div>
    </div>
  );
};
