import React from "react";
import { useBundle } from "../context/BundleContext";
import { AccordionStep } from "../components/AccordionStep";
import { CheckoutPanel } from "../components/CheckoutPanel";
import { ReviewItemsPanel } from "../components/ReviewItemsPanel";

export const SummaryPage: React.FC = () => {
  const { steps, toastMessage } = useBundle();

  return (
    <div className="summary-page">
      <div className="sp-builder-section">
        <div className="sp-hero-header">
          <h1 className="sp-hero-title">Let's get started!</h1>
        </div>
        <div className="sp-accordion-list">
          {steps.map((step) => (
            <AccordionStep key={step.id} step={step} />
          ))}
        </div>
      </div>

      <ReviewItemsPanel />
      <CheckoutPanel />

      {toastMessage && (
        <div className="saved-toast" role="status">
          {toastMessage}
        </div>
      )}
    </div>
  );
};
