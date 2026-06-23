import React, { useState } from "react";
import { BundleProvider } from "./context/BundleContext";
import { SummaryPage } from "./pages/SummaryPage";
import { BuilderPage } from "./pages/BuilderPage";
import { OrderSummaryPage } from "./pages/OrderSummaryPage";

type PageId = "summary" | "builder" | "order-summary";

const AppContent: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageId>("summary");

  return (
    <div className="app-root">
      <nav className="app-nav">
        <div className="nav-inner">
          <div className="nav-logo">
            <span className="nav-logo-text">wyze</span>
            <span className="nav-logo-sub">Bundle Builder</span>
          </div>
          <div className="nav-tabs">
            <button
              type="button"
              className={`nav-tab${currentPage === "builder" ? " active" : ""}`}
              onClick={() => setCurrentPage("builder")}
            >
              Builder
            </button>
            <button
              type="button"
              className={`nav-tab${currentPage === "summary" ? " active" : ""}`}
              onClick={() => setCurrentPage("summary")}
            >
              Summary
            </button>
            <button
              type="button"
              className={`nav-tab${
                currentPage === "order-summary" ? " active" : ""
              }`}
              onClick={() => setCurrentPage("order-summary")}
            >
              Order Summary
            </button>
          </div>
        </div>
      </nav>

      <main className="app-main">
        {currentPage === "builder" ? (
          <BuilderPage />
        ) : currentPage === "summary" ? (
          <SummaryPage />
        ) : (
          <OrderSummaryPage />
        )}
      </main>
    </div>
  );
};

function App() {
  return (
    <BundleProvider>
      <AppContent />
    </BundleProvider>
  );
}

export default App;
