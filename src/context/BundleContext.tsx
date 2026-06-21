import React, { createContext, useContext, useState, useEffect } from 'react';
import productsData from '../data/products.json';

export interface Variant {
  id: string;
  name: string;
  colorCode: string;
  image: string;
  swatchImage: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  learnMoreUrl?: string;
  badge?: string;
  basePrice: number;
  price: number;
  category: string;
  image?: string;
  isPlan?: boolean;
  isRequired?: boolean;
  variants?: Variant[];
}

export interface Step {
  id: string;
  number: number;
  title: string;
  iconName: string;
  products: Product[];
}

interface BundleContextType {
  steps: Step[];
  quantities: { [key: string]: number };
  activeVariants: { [productId: string]: string };
  openStep: number;
  toastMessage: string | null;
  setQuantity: (productId: string, variantId: string | undefined, qty: number) => void;
  setActiveVariant: (productId: string, variantId: string) => void;
  setOpenStep: (stepNumber: number) => void;
  toggleStep: (stepNumber: number) => void;
  saveConfiguration: () => void;
  resetConfiguration: () => void;
  getQuantity: (productId: string, variantId: string | undefined) => number;
  getCardTotalQuantity: (productId: string) => number;
  getStepSelectedCount: (stepId: string) => number;
  isProductSelected: (productId: string) => boolean;
}

const BundleContext = createContext<BundleContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'wyze_bundle_builder_config';

const INITIAL_QUANTITIES: { [key: string]: number } = {
  'wyze-cam-v4_white': 1,
  'wyze-cam-v4_black': 0,
  'wyze-cam-v4_grey': 0,
  'wyze-cam-pan-v3_white': 2,
  'wyze-cam-pan-v3_black': 0,
  'cam-unlimited': 1,
  'wyze-sense-motion-sensor': 2,
  'wyze-sense-hub': 1,
  'wyze-microsd-card': 2,
  'wyze-sense-keypad': 0,
};

const INITIAL_VARIANTS: { [productId: string]: string } = {
  'wyze-cam-v4': 'white',
  'wyze-cam-pan-v3': 'white',
};

const typedSteps = productsData.steps as unknown as Step[];

export const BundleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [quantities, setQuantities] = useState<{ [key: string]: number }>(INITIAL_QUANTITIES);
  const [activeVariants, setActiveVariants] = useState<{ [productId: string]: string }>(INITIAL_VARIANTS);
  const [openStep, setOpenStepState] = useState<number>(1);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.quantities) setQuantities(parsed.quantities);
        if (parsed.activeVariants) setActiveVariants(parsed.activeVariants);
        if (parsed.openStep) setOpenStepState(parsed.openStep);
      } catch (e) {
        console.error('Failed to load saved configuration', e);
      }
    }
  }, []);

  const getQuantity = (productId: string, variantId: string | undefined): number => {
    const key = variantId ? `${productId}_${variantId}` : productId;
    return quantities[key] || 0;
  };

  const getCardTotalQuantity = (productId: string): number => {
    const product = typedSteps
      .flatMap(s => s.products)
      .find(p => p.id === productId);
    
    if (!product) return 0;
    
    if (product.variants) {
      return product.variants.reduce((sum: number, v: Variant) => sum + getQuantity(productId, v.id), 0);
    }
    
    return getQuantity(productId, undefined);
  };

  const setQuantity = (productId: string, variantId: string | undefined, qty: number) => {
    const key = variantId ? `${productId}_${variantId}` : productId;
    
    // Check if required product
    const product = typedSteps
      .flatMap(s => s.products)
      .find(p => p.id === productId);
    
    let finalQty = Math.max(0, qty);
    if (product?.isRequired && finalQty < 1) {
      finalQty = 1; // cannot reduce below 1 if required
    }

    setQuantities(prev => ({
      ...prev,
      [key]: finalQty
    }));
  };

  const setActiveVariant = (productId: string, variantId: string) => {
    setActiveVariants(prev => ({
      ...prev,
      [productId]: variantId
    }));
  };

  const setOpenStep = (stepNumber: number) => {
    setOpenStepState(stepNumber);
  };

  const toggleStep = (stepNumber: number) => {
    setOpenStepState(prev => (prev === stepNumber ? 0 : stepNumber));
  };

  const saveConfiguration = () => {
    const dataToSave = {
      quantities,
      activeVariants,
      openStep
    };
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(dataToSave));
    
    setToastMessage('Saved successfully!');
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const resetConfiguration = () => {
    setQuantities(INITIAL_QUANTITIES);
    setActiveVariants(INITIAL_VARIANTS);
    setOpenStepState(1);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    
    setToastMessage('Reset successfully!');
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const isProductSelected = (productId: string): boolean => {
    return getCardTotalQuantity(productId) > 0;
  };

  const getStepSelectedCount = (stepId: string): number => {
    const step = typedSteps.find(s => s.id === stepId);
    if (!step) return 0;
    
    return step.products.filter(p => isProductSelected(p.id)).length;
  };

  return (
    <BundleContext.Provider
      value={{
        steps: typedSteps,
        quantities,
        activeVariants,
        openStep,
        toastMessage,
        setQuantity,
        setActiveVariant,
        setOpenStep,
        toggleStep,
        saveConfiguration,
        resetConfiguration,
        getQuantity,
        getCardTotalQuantity,
        getStepSelectedCount,
        isProductSelected
      }}
    >
      {children}
    </BundleContext.Provider>
  );
};

export const useBundle = () => {
  const context = useContext(BundleContext);
  if (!context) {
    throw new Error('useBundle must be used within a BundleProvider');
  }
  return context;
};
