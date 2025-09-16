// Hydration fix for browser extensions
(function() {
  'use strict';
  
  // List of known browser extension attributes that cause hydration issues
  const extensionAttributes = [
    'bis_skin_checked',
    'bis_register', 
    '__processed_328e24d6-4257-4662-9e52-fdc195f6d6f2__',
    'data-new-gr-c-s-check-loaded',
    'data-gr-ext-installed'
  ];

  // Function to remove extension attributes
  function removeExtensionAttributes() {
    extensionAttributes.forEach(attr => {
      const elements = document.querySelectorAll(`[${attr}]`);
      elements.forEach(element => {
        element.removeAttribute(attr);
      });
    });
  }

  // Override console.error to filter hydration warnings
  const originalConsoleError = console.error;
  console.error = function(...args) {
    const message = args[0];
    if (typeof message === 'string' && 
        (message.includes('Hydration') || 
         message.includes('hydration') ||
         message.includes('server rendered HTML'))) {
      // Silently ignore hydration warnings caused by browser extensions
      return;
    }
    originalConsoleError.apply(console, args);
  };

  // Clean attributes on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', removeExtensionAttributes);
  } else {
    removeExtensionAttributes();
  }

  // Set up mutation observer to catch extension attributes being added
  if (typeof MutationObserver !== 'undefined') {
    const observer = new MutationObserver(function(mutations) {
      mutations.forEach(function(mutation) {
        if (mutation.type === 'attributes') {
          const target = mutation.target;
          const attributeName = mutation.attributeName;
          
          if (extensionAttributes.includes(attributeName)) {
            target.removeAttribute(attributeName);
          }
        }
      });
    });

    // Start observing after a short delay to avoid interfering with React
    setTimeout(() => {
      observer.observe(document.body, {
        attributes: true,
        subtree: true,
        attributeFilter: extensionAttributes
      });
    }, 100);
  }
})();
