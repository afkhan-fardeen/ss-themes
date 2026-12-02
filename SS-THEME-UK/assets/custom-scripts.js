
      // Store current pending color selection
let currentPendingColor = null;
let drawerObserver = null;

// Function to handle color variant selection after drawer opens
function selectColorVariant(targetColor) {
  currentPendingColor = targetColor;
  
  // Stop any existing observer
  if (drawerObserver) {
    drawerObserver.disconnect();
  }
  
  // Function to check if drawer is properly opened and updated
  const isDrawerReady = () => {
    const quickCartDrawer = document.querySelector('quick-cart-drawer');
    return quickCartDrawer && quickCartDrawer.classList.contains('is--open');
  };
  
  // Function to actually select variants
  const performVariantSelection = () => {
    if (!isDrawerReady()) {
      console.log('Drawer not ready (missing is--open class), waiting...');
      return false;
    }
    
    const drawer = document.querySelector('.quick-cart-drawer__main');
    const variantOptionsAll = drawer ? drawer.querySelectorAll('.product__variant-options') : [];
    
    if (drawer && variantOptionsAll.length > 0) {
      let colorSelected = false;
      
      // Handle first .product__variant-options (color selection)
      if (variantOptionsAll[0]) {
        const firstVariantOptions = variantOptionsAll[0];
        const radioInputs = firstVariantOptions.querySelectorAll('input[type="radio"]');
        
        // Try to find matching color by value
        radioInputs.forEach(input => {
          if (!colorSelected && input.value === targetColor) {
            input.click();
            console.log(`Selected variant: ${targetColor}`);
            colorSelected = true;
            return;
          }
        });
        
        // If no exact match found, try checking labels
        if (!colorSelected) {
          const labels = firstVariantOptions.querySelectorAll('label');
          labels.forEach(label => {
            if (!colorSelected && label.textContent.trim() === targetColor) {
              const associatedInput = label.querySelector('input[type="radio"]') || 
                                     document.getElementById(label.getAttribute('for'));
              if (associatedInput) {
                associatedInput.click();
                console.log(`Selected variant via label: ${targetColor}`);
                colorSelected = true;
                return;
              }
            }
          });
        }
      }
      
      // Handle second .product__variant-options (select first radio input)
      if (variantOptionsAll.length > 1 && variantOptionsAll[1]) {
        const secondVariantOptions = variantOptionsAll[1];
        const firstRadioInput = secondVariantOptions.querySelector('input[type="radio"]');
        
        if (firstRadioInput) {
          firstRadioInput.click();
          console.log(`Selected first option from second variant group: ${firstRadioInput.value || 'unknown'}`);
        }
      }
      
      if (!colorSelected) {
        console.warn(`Could not find matching color variant: ${targetColor}`);
      }
      
      return true; // Selection attempted
    }
    return false; // Not ready yet
  };
  
  // Don't try immediate selection - wait for proper drawer state
  
  // Set up observers to watch for both drawer state and content changes
  const quickCartDrawer = document.querySelector('quick-cart-drawer');
  if (quickCartDrawer) {
    drawerObserver = new MutationObserver((mutations) => {
      let shouldAttemptSelection = false;
      
      mutations.forEach((mutation) => {
        // Check for class changes on quick-cart-drawer
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          if (quickCartDrawer.classList.contains('is--open')) {
            console.log('Drawer opened (is--open class added)');
            shouldAttemptSelection = true;
          }
        }
        
        // Check for content changes in the main drawer
        if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
          mutation.addedNodes.forEach(node => {
            if (node.nodeType === 1) {
              if (node.classList && node.classList.contains('product__variant-options')) {
                console.log('Variant options added to drawer');
                shouldAttemptSelection = true;
              } else if (node.querySelector && node.querySelector('.product__variant-options')) {
                console.log('Container with variant options added to drawer');
                shouldAttemptSelection = true;
              }
            }
          });
        }
      });
      
      if (shouldAttemptSelection && currentPendingColor === targetColor) {
        console.log('Attempting variant selection after drawer update...');
        setTimeout(() => {
          if (performVariantSelection()) {
            // Stop observing after successful selection
            drawerObserver.disconnect();
            currentPendingColor = null;
          }
        }, 100); // Small delay to ensure content is fully loaded
      }
    });
    
    // Observe both the drawer element itself and its content
    drawerObserver.observe(quickCartDrawer, {
      attributes: true,
      attributeFilter: ['class'],
      childList: true,
      subtree: true
    });
    
    // Fallback timeout in case observer doesn't catch the change
    setTimeout(() => {
      if (currentPendingColor === targetColor) {
        console.log('Fallback timeout triggered');
        performVariantSelection();
      }
    }, 2000);
  }
}

// Function to handle button clicks
function handleAddToCartClick(event) {
  const button = event.currentTarget;
  const productColor = button.getAttribute('data-product-color');
  
  if (productColor) {
    console.log(`Button clicked for color: ${productColor}`);
    
    // Select the color variant after drawer opens
    selectColorVariant(productColor);
  }
}

// Add event listeners to all matching buttons
function initializeColorSelector() {
  const buttons = document.querySelectorAll('.quick-cart-drawer__trigger.product-card__add-to-cart--button');
  
  buttons.forEach(button => {
    button.addEventListener('click', handleAddToCartClick);
  });
  
  console.log(`Initialized color selector for ${buttons.length} buttons`);
}

// Keep track of initialized buttons to avoid duplicate event listeners
const initializedButtons = new WeakSet();

// Enhanced initialization function that removes old listeners and adds new ones
function initializeColorSelector() {
  const buttons = document.querySelectorAll('.quick-cart-drawer__trigger.product-card__add-to-cart--button');
  
  buttons.forEach(button => {
    // Only add listener if not already initialized
    if (!initializedButtons.has(button)) {
      button.addEventListener('click', handleAddToCartClick);
      initializedButtons.add(button);
    }
  });
  
  console.log(`Initialized color selector for ${buttons.length} buttons (${buttons.length} total on page)`);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeColorSelector);
} else {
  initializeColorSelector();
}

// Global MutationObserver to handle AJAX filter updates and dynamic content
function initializeGlobalObserver() {
  const globalObserver = new MutationObserver((mutations) => {
    let shouldReinit = false;
    
    mutations.forEach((mutation) => {
      if (mutation.type === 'childList') {
        // Check for added nodes that might contain product buttons
        mutation.addedNodes.forEach(node => {
          if (node.nodeType === 1) { // Element node
            // Check if the added node is a button or contains buttons
            if (node.classList && node.classList.contains('quick-cart-drawer__trigger')) {
              shouldReinit = true;
            } else if (node.querySelector) {
              // Check for product containers, grid items, or other common AJAX update containers
              const hasProductButtons = node.querySelectorAll('.quick-cart-drawer__trigger.product-card__add-to-cart--button').length > 0;
              const isProductContainer = node.classList.contains('product') || 
                                       node.classList.contains('product-card') || 
                                       node.classList.contains('product-item') ||
                                       node.classList.contains('grid-item') ||
                                       node.querySelector('.product') ||
                                       node.querySelector('.product-card') ||
                                       node.querySelector('.product-item');
              
              if (hasProductButtons || isProductContainer) {
                shouldReinit = true;
              }
            }
          }
        });
        
        // Check for removed nodes (products being filtered out)
        if (mutation.removedNodes.length > 0) {
          mutation.removedNodes.forEach(node => {
            if (node.nodeType === 1) {
              const hadProductButtons = node.classList && (
                node.classList.contains('product') ||
                node.classList.contains('product-card') ||
                node.classList.contains('product-item') ||
                node.classList.contains('grid-item')
              );
              
              if (hadProductButtons) {
                shouldReinit = true;
              }
            }
          });
        }
      }
    });
    
    if (shouldReinit) {
      console.log('AJAX content change detected, reinitializing color selector...');
      // Small delay to ensure AJAX content is fully loaded
      setTimeout(() => {
        initializeColorSelector();
      }, 100);
    }
  });
  
  globalObserver.observe(document.body, {
    childList: true,
    subtree: true
  });
  
  console.log('Global observer initialized for AJAX filter updates');
}

// Start the global observer
initializeGlobalObserver();
