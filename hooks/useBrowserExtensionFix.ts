"use client";

import { useEffect } from 'react';

/**
 * Custom hook to handle browser extension attributes that cause hydration mismatches
 * This hook removes known browser extension attributes after component mount
 */
export const useBrowserExtensionFix = () => {
  useEffect(() => {
    // List of known browser extension attributes that cause hydration issues
    const extensionAttributes = [
      'bis_skin_checked',
      'bis_register',
      '__processed_328e24d6-4257-4662-9e52-fdc195f6d6f2__'
    ];

    const removeExtensionAttributes = () => {
      extensionAttributes.forEach(attr => {
        // Find all elements with the extension attribute
        const elements = document.querySelectorAll(`[${attr}]`);
        elements.forEach(element => {
          element.removeAttribute(attr);
        });
      });
    };

    // Remove attributes immediately
    removeExtensionAttributes();

    // Set up a mutation observer to catch any new attributes added by extensions
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes') {
          const target = mutation.target as Element;
          extensionAttributes.forEach(attr => {
            if (target.hasAttribute(attr)) {
              target.removeAttribute(attr);
            }
          });
        }
      });
    });

    // Start observing the document for attribute changes
    observer.observe(document.body, {
      attributes: true,
      subtree: true,
      attributeFilter: extensionAttributes
    });

    // Cleanup observer on unmount
    return () => {
      observer.disconnect();
    };
  }, []);
};
