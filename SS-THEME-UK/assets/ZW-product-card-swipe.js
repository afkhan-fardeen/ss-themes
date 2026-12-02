  // /**
  //  * [ZW] Product Card Swipe - Page 31
  //  * Allows swiping between product images on mobile
  //  */

  // (function() {
  //   'use strict';
    
  //   // Only run on mobile/tablet
  //   if (window.innerWidth > 989) return;
    
  //   function initProductCardSwipe() {
  //     const productCards = document.querySelectorAll('product-card, .card, .card-product, .product-card');
      
  //     console.log('[ZW Swipe] Found', productCards.length, 'product cards');
      
  //     productCards.forEach((card, index) => {
  //       // Skip if already initialized
  //       if (card.hasAttribute('data-zw-swipe-init')) return;
  //       card.setAttribute('data-zw-swipe-init', 'true');
        
  //       const mediaContainer = card.querySelector('.product-card__media, .card__media, .media');
  //       if (!mediaContainer) {
  //         console.log('[ZW Swipe] Card', index, '- No media container found');
  //         return;
  //       }
        
  //       // Skip if already has swipe
  //       if (mediaContainer.hasAttribute('data-zw-swipe-enabled')) return;
        
  //       // Get all images in the card (INCLUDE hover images for swipe)
  //       const allImages = Array.from(mediaContainer.querySelectorAll('img'));
  //       // Take first 3 images maximum
  //       const images = allImages.slice(0, 3);
        
  //       console.log('[ZW Swipe] Card', index, 'has', images.length, 'images for swipe (total:', allImages.length, ')');
        
  //       // Only apply swipe if there are 2+ images
  //       if (images.length <= 1) {
  //         console.log('[ZW Swipe] Card', index, '- Only', images.length, 'image, skipping');
  //         return;
  //       }
        
  //       // Mark as having multiple images for CSS
  //       mediaContainer.setAttribute('data-multiple-images', 'true');
  //       mediaContainer.setAttribute('data-zw-swipe-enabled', 'true');
        
  //       let currentIndex = 0;
  //       let startX = 0;
  //       let startY = 0;
  //       let isDragging = false;
  //       let isHorizontalSwipe = false;
        
  //       // Setup images for swipe - make all images stack
  //       images.forEach((img, i) => {
  //         // Force absolute positioning for all images
  //         img.style.position = 'absolute';
  //         img.style.inset = '0';
  //         img.style.width = '100%';
  //         img.style.height = '100%';
  //         img.style.objectFit = 'cover';
  //         img.style.transition = 'opacity 0.3s ease';
          
  //         if (i === 0) {
  //           img.style.opacity = '1';
  //           img.style.zIndex = '1';
  //         } else {
  //           img.style.opacity = '0';
  //           img.style.zIndex = '0';
  //         }
  //       });
        
  //       // Create dot indicators
  //       if (images.length > 1) {
  //         const dotsContainer = document.createElement('div');
  //         dotsContainer.className = 'zw-swipe-dots';
  //         dotsContainer.style.cssText = `
  //           position: absolute;
  //           bottom: 8px;
  //           left: 8px;
  //           display: inline-flex;
  //           align-items: center;
  //           gap: 4px;
  //           background: rgba(0,0,0,0.5);
  //           padding: 4px 8px;
  //           border-radius: 8px;
  //           z-index: 20;
  //           pointer-events: auto;
  //           width: auto;
  //           max-width: fit-content;
  //           height: auto;
  //           max-height: 20px;
  //         `;
          
  //         images.forEach((_, i) => {
  //           const dot = document.createElement('span');
  //           dot.className = 'zw-swipe-dot';
  //           dot.style.cssText = `
  //             width: 5px;
  //             height: 5px;
  //             border-radius: 50%;
  //             background: ${i === 0 ? 'white' : 'rgba(255,255,255,0.5)'};
  //             transition: all 0.3s ease;
  //             cursor: pointer;
  //             flex-shrink: 0;
  //           `;
  //           dot.setAttribute('data-index', i);
  //           dotsContainer.appendChild(dot);
  //         });
          
  //         mediaContainer.style.position = 'relative';
  //         mediaContainer.appendChild(dotsContainer);
  //         console.log('[ZW-Swipe] Created', images.length, 'dots for product card');
  //       }
        
  //       // Update active dot
  //       function updateDots() {
  //         const dots = mediaContainer.querySelectorAll('.zw-swipe-dot');
  //         dots.forEach((dot, i) => {
  //           dot.style.background = i === currentIndex ? 'white' : 'rgba(255,255,255,0.5)';
  //           dot.style.width = i === currentIndex ? '16px' : '5px';
  //           dot.style.borderRadius = i === currentIndex ? '3px' : '50%';
  //         });
  //       }
        
  //       // Show image at index
  //       function showImage(index) {
  //         images.forEach((img, i) => {
  //           if (i === index) {
  //             img.style.opacity = '1';
  //             img.style.zIndex = '1';
  //           } else {
  //             img.style.opacity = '0';
  //             img.style.zIndex = '0';
  //           }
  //         });
  //         currentIndex = index;
  //         updateDots();
  //       }
        
  //       // Touch start
  //       mediaContainer.addEventListener('touchstart', (e) => {
  //         startX = e.touches[0].clientX;
  //         startY = e.touches[0].clientY;
  //         isDragging = true;
  //         isHorizontalSwipe = false;
  //       }, { passive: true });
        
  //       // Touch move - only prevent scroll if horizontal swipe
  //       mediaContainer.addEventListener('touchmove', (e) => {
  //         if (!isDragging) return;
          
  //         const currentX = e.touches[0].clientX;
  //         const currentY = e.touches[0].clientY;
  //         const diffX = Math.abs(currentX - startX);
  //         const diffY = Math.abs(currentY - startY);
          
  //         // Detect if swipe is more horizontal than vertical
  //         if (diffX > diffY && diffX > 10) {
  //           isHorizontalSwipe = true;
  //           e.preventDefault(); // Only prevent for horizontal swipes
  //         } else if (diffY > diffX) {
  //           // More vertical movement - allow scroll
  //           isDragging = false;
  //         }
  //       }, { passive: false });
        
  //       // Touch end
  //       mediaContainer.addEventListener('touchend', (e) => {
  //         if (!isDragging && !isHorizontalSwipe) return;
  //         isDragging = false;
          
  //         // Only change image if it was a horizontal swipe
  //         if (isHorizontalSwipe) {
  //           const endX = e.changedTouches[0].clientX;
  //           const diff = startX - endX;
            
  //           // Swipe threshold
  //           if (Math.abs(diff) > 50) {
  //             if (diff > 0) {
  //               // Swipe left - next image
  //               const nextIndex = (currentIndex + 1) % images.length;
  //               showImage(nextIndex);
  //             } else {
  //               // Swipe right - previous image
  //               const prevIndex = (currentIndex - 1 + images.length) % images.length;
  //               showImage(prevIndex);
  //             }
  //           }
  //         }
          
  //         isHorizontalSwipe = false;
  //       }, { passive: true });
        
  //       // Click on dots to change image
  //       const dots = mediaContainer.querySelectorAll('.zw-swipe-dot');
  //       dots.forEach((dot) => {
  //         dot.addEventListener('click', (e) => {
  //           e.preventDefault();
  //           e.stopPropagation();
  //           const index = parseInt(dot.getAttribute('data-index'));
  //           showImage(index);
  //         });
  //       });
        
  //       // Prevent card link click when swiping
  //       let clickStartX = 0;
  //       card.addEventListener('mousedown', (e) => {
  //         clickStartX = e.clientX;
  //       });
        
  //       card.addEventListener('click', (e) => {
  //         const clickEndX = e.clientX;
  //         if (Math.abs(clickStartX - clickEndX) > 10) {
  //           e.preventDefault();
  //         }
  //       });
        
  //       console.log('[ZW Swipe] ✅ Swipe enabled for card', index, 'with', images.length, 'images');
  //     });
  //   }
    
  //   // Initialize on page load
  //   if (document.readyState === 'loading') {
  //     document.addEventListener('DOMContentLoaded', initProductCardSwipe);
  //   } else {
  //     initProductCardSwipe();
  //   }
    
  //   // Re-initialize when new products are loaded (infinite scroll, filters, etc.)
  //   const observer = new MutationObserver(() => {
  //     initProductCardSwipe();
  //   });
    
  //   observer.observe(document.body, {
  //     childList: true,
  //     subtree: true
  //   });
    
  // })();

