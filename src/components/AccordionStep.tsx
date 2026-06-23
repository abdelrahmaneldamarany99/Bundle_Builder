import React from "react";
import { useBundle } from "../context/BundleContext";
import type { Step } from "../context/BundleContext";
import { ProductCard } from "./ProductCard";
import Arrow from "./Arrow";

interface AccordionStepProps {
  step: Step;
}

export const AccordionStep: React.FC<AccordionStepProps> = ({ step }) => {
  const { openStep, toggleStep, setOpenStep, getStepSelectedCount, steps } =
    useBundle();

  const isOpen = openStep === step.number;
  const selectedCount = getStepSelectedCount(step.id);
  const hasSelection = selectedCount > 0;

  const getIconPath = (iconName: string) => {
    switch (iconName) {
      case "camera":
        return "camera.png";
      case "plan":
        return "logo_hms_new 1 (1).png";
      case "sensors":
        return "Group 1417 (1).png";
      case "protection":
        return "Frame 1419.png";
      default:
        return "image 16.png";
    }
  };

  const nextStep =
    step.number < 4 ? steps.find((s) => s.number === step.number + 1) : null;

  return (
    <div className="step-container">
      <button
        type="button"
        className="step-header"
        onClick={() => toggleStep(step.number)}
        aria-expanded={isOpen}
      >
        <span className="step-meta">STEP {step.number} OF 4</span>
        <div className="step-main-row">
          <div className="step-title-block">
            <div className="step-icon-wrapper">
              <img
                src={`/assets/${getIconPath(step.iconName)}`}
                alt=""
                aria-hidden="true"
              />
            </div>
            <h2 className="step-title">{step.title}</h2>
          </div>
          <div
            className={`step-status ${
              hasSelection ? "has-selection" : "no-selection"
            }`}
          >
            {hasSelection && <span>{selectedCount} selected</span>}
            <span className={`step-chevron ${isOpen ? "open" : "closed"}`}>
              {isOpen ? <Arrow open={isOpen} /> : <Arrow open={!isOpen} />}
            </span>
          </div>
        </div>
      </button>

      <div className={`step-content-outer ${isOpen ? "open" : ""}`}>
        <div className="step-content-inner">
          <div className="products-grid">
            {step.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {nextStep && (
            <div className="step-actions">
              <button
                type="button"
                className="btn-next"
                onClick={() => setOpenStep(nextStep.number)}
              >
                Next: {nextStep.title}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
