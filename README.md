# Wyze Bundle Builder Prototype

A working React, TypeScript, and Vite prototype representing a multi-step bundle builder with a live review panel.

## Features

- **Responsive Two-Column Design**:
  - Left column features a vertical 4-step accordion walking the shopper through security system setup.
  - Right column contains the live review panel ("Your security system") which aggregates, categorizes, and sums up the configurations.
  - Fully responsive from high-res desktop monitors down to mobile screens.
- **Accordion Step-by-Step Flow**:
  - Interactive headers showing step status, number of distinct products selected, and expand/collapse icons.
  - "Next: [Step Title]" button at the end of each step to smoothly advance forward.
- **Variant Selector Logic (Color Chips)**:
  - Color variants (like White/Black for Wyze Cam v4) are tracked separately.
  - Each variant maintains its own unique quantity.
  - Selecting a variant binds the product card's quantity stepper to that specific variant's count.
  - Review panel lists each variant with quantity > 0 as separate line items.
- **Live Review Panel & Totals Sync**:
  - Synced quantity steppers on both the builder cards and review panel lines (modifying one updates the other instantly).
  - Categorized grouping (Cameras, Sensors, Accessories, Plan).
  - Correct discount badge calculations, comparison totals, shipping fees, and savings callouts matching the design.
  - No stepper for the monthly plan (sub-based) or disabled decrement button on required components.
- **Local Storage Persistence**:
  - Clicking "Save my system for later" stores configuration and active selections.
  - Re-visits or page reloads automatically restore the state.
- **Modern Tech Stack**:
  - Built with React, TypeScript, Vite, and custom Vanilla CSS.
  - Pure CSS variables used for state-of-the-art styling without Tailwind overhead.
  - No generic layouts. Includes a Plus Jakarta Sans geometric font, smooth transitions, glassmorphism panel borders, and hover elevations.

---

## Getting Started

### Prerequisites

You will need [Node.js](https://nodejs.org/) (v16+ recommended) installed on your machine.

### Installation

1. Clone this repository (or navigate to the project directory if working locally).
2. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally

To start the Vite development server:
```bash
npm run dev
```
Open your browser and navigate to the printed URL (typically `http://localhost:5173`).

### Building for Production

To run the TypeScript compilation check and build the production-ready bundle:
```bash
npm run build
```
The output assets will be located in the `dist/` directory.

---

## Architecture & Code Structure

```
Bundle_Builder/
├── public/
│   └── assets/             # Images, icons, and badges used in UI
├── src/
│   ├── components/
│   │   ├── AccordionStep.tsx   # Custom accordion wrappers & step logic
│   │   ├── ProductCard.tsx     # Handles hardware details, plan selection, and color chip binds
│   │   ├── QuantityStepper.tsx # Synchronized +/- input control
│   │   ├── ReviewPanel.tsx     # Summarized right column sidebar & price aggregator
│   │   └── VariantSelector.tsx # Renders color swatch swatches & labels
│   ├── context/
│   │   └── BundleContext.tsx   # Core state provider (quantities, active variants, active accordion step)
│   ├── data/
│   │   └── products.json       # JSON data-source for steps & products
│   ├── App.tsx             # Entry layout and coordinative element
│   ├── index.css           # Design tokens, variables, responsive typography, and layouts
│   └── main.tsx
├── package.json
└── vite.config.ts
```

---

## Architectural Decisions & Tradeoffs

1. **State Management**:
   We utilized React Context (`BundleContext.tsx`) as the central state hub. This avoids prop-drilling across steps, cards, steppers, and the review panel, ensuring that any quantity change in one component instantly syncs across the rest of the application.
2. **Product Data & Image Handling**:
   The app is completely data-driven from `src/data/products.json`. To prevent Vite asset hash mismatches when dynamically referring to images, we stored UI assets inside the `/public/assets` folder. This guarantees that images remain accessible using straightforward static URLs in both development and production.
3. **Variant Stepper Binding**:
   Since variants (like White/Black Wyze Cam v4) have independent quantities, the state represents quantities as a map of `[productId_variantId]`. The product card binds its active stepper to the selected variant's key, allowing seamless switching without clearing quantities of other colors. The review panel iterates over these combinations to list active variants as individual line items.
4. **Subscription Plan Behavior**:
   A monthly subscription (Cam Unlimited) behaves differently from physical hardware: it doesn't make sense to purchase a quantity of "2 plans" or use a "+/-" stepper. We made a deliberate UX design decision to present plans with a "Select / Added" action button on the card, and rendered the review panel line item without a stepper control.
