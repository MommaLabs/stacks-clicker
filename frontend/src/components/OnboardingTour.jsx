import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const steps = [
  { target: 'logo', content: 'Welcome to Stacks Clicker V2! This is your gateway to the Stacks ecosystem.' },
  { target: 'interaction-section', content: 'Here you can interact with various smart contracts - Click, Tip, and Vote!' },
  { target: 'stats-aside', content: 'Track your real-time performance and transaction history here.' },
  { target: 'wallet-section', content: 'Connect your wallet and monitor network status right here.' }
];

export default function OnboardingTour() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  // Effect to manage body overflow and initial focus when the tour becomes visible
  useEffect(() => {
    if (isVisible) {
      document.body.style.overflow = 'hidden';
      // Initial focus on the tour modal
      // Note: The selector '.tour-btn.primary' is used as per instruction.
      // If no element matches, focus will not be set.
      const firstBtn = document.querySelector('.tour-btn.primary');
      firstBtn?.focus();
    } else {
      document.body.style.overflow = 'unset';
    }
    // Cleanup function to ensure overflow is reset if component unmounts while tour is visible
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isVisible]); // Re-run this effect when isVisible changes

  // Existing effect to check localStorage and trigger tour visibility
  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }
    const hasSeenTour = localStorage.getItem('hasSeenTour');
    if (!hasSeenTour) {
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, []);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      dismiss();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const dismiss = () => {
    setIsVisible(false);
    if (typeof window === 'undefined') {
      return;
    }
    localStorage.setItem('hasSeenTour', 'true');
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <div className="tour-overlay-backdrop" onClick={dismiss} aria-hidden="true" role="presentation">
        <motion.div
          className="tour-card"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label="Onboarding Tour"
        >
          <div className="tour-header">
            <div className="tour-step-dots">
              {steps.map((_, i) => (
                <div key={i} className={`step-dot ${i === currentStep ? 'active' : ''}`} />
              ))}
            </div>
            <button type="button" className="tour-close-top" onClick={dismiss} aria-label="Close tour overlay" title="Close tour">×</button>
          </div>
          <div className="tour-progress" aria-live="polite">Step {currentStep + 1} of {steps.length}</div>
          <p className="tour-content">{steps[currentStep].content}</p>
          <div className="tour-footer">
            <div className="footer-left">
              <button type="button" className="tour-skip" onClick={dismiss}>
                Skip
              </button>
              {currentStep > 0 && (
                <button type="button" className="tour-back" onClick={handleBack}>
                  Back
                </button>
              )}
            </div>
            <button type="button" className="tour-next" onClick={handleNext}>
              {currentStep === steps.length - 1 ? 'Get Started' : 'Next'}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
