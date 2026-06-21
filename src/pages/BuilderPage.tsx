import React from "react";
import { useBundle } from "../context/BundleContext";
import { AccordionStep } from "../components/AccordionStep";
import { ReviewPanel } from "../components/ReviewPanel";
import { CheckoutSidebar } from "../components/CheckoutSidebar";

export const BuilderPage: React.FC = () => {
  const { steps, toastMessage } = useBundle();

  return (
    <div className="builder-page">
      <div className="bp-left-col">
        
        <div className="bp-accordion-list">
          {steps.map((step) => (
            <AccordionStep key={step.id} step={step} />
          ))}
        </div>
      </div>

      <div className="bp-right-col">
        <ReviewPanel />
        <CheckoutSidebar />
      </div>

      {toastMessage && (
        <div className="saved-toast" role="status">
          {toastMessage}
        </div>
      )}
    </div>
  );
};
