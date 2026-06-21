import React from "react";

interface QuantityStepperProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  min?: number;
  disabled?: boolean;
  compact?: boolean;
}

export const QuantityStepper: React.FC<QuantityStepperProps> = ({
  quantity,
  onIncrement,
  onDecrement,
  min = 0,
  disabled = false,
  compact = false,
}) => {
  return (
    <div
      className={`stepper-container${compact ? " stepper-compact" : ""}`}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        className="stepper-btn minus"
        onClick={onDecrement}
        disabled={disabled || quantity <= min}
        aria-label="Decrease quantity"
      >
        &minus;
      </button>
      <span className="stepper-count">{quantity}</span>
      <button
        type="button"
        className="stepper-btn plus"
        onClick={onIncrement}
        disabled={disabled}
        aria-label="Increase quantity"
      >
        &#43;
      </button>
    </div>
  );
};
