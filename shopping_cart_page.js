// Shopping Cart Page logic - renders cart contents into full page layout

(function() {
  function renderCartPage() {
    const container = document.getElementById('cart-page-content');
    if (!container) return;

    // Use existing cart and helpers from components/cart_page.js
    if (typeof getCart !== 'function' || typeof getCartTotal !== 'function') {
      console.warn('Cart functions not available. Ensure components/cart_page.js is loaded before this script.');
      return;
    }

    const items = getCart();

    if (!items || items.length === 0) {
      container.innerHTML = `
        <div class="cart-empty-state">
          <div class="cart-empty-icon"><i class="fas fa-shopping-bag"></i></div>
          <h2 class="cart-empty-title">Your cart is empty</h2>
          <p class="cart-empty-message">Discover our beautiful collection and add some items to your cart.</p>
          <a class="shop-now-btn" href="products.html"><i class="fas fa-store"></i> Shop Now</a>
        </div>
      `;
      return;
    }

    // Build items list
    let itemsHTML = '';
    let subtotal = 0;

    items.forEach((item, index) => {
      const itemTotal = item.price * item.quantity;
      subtotal += itemTotal;
      const imageUrl = item.image || 'https://via.placeholder.com/80x80/ff69b4/ffffff?text=Product';

      itemsHTML += `
        <div class="cart-item">
          <div class="cart-item-image">
            <img src="${imageUrl}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/80x80/ff69b4/ffffff?text=Product'">
          </div>
          <div class="cart-item-details">
            <div class="cart-item-header">
              <h4 class="cart-item-name">${item.name}</h4>
              <button class="cart-item-remove" onclick="removeFromCart(${index})" title="Remove item">
                <i class="fas fa-times"></i>
              </button>
            </div>
            <div class="cart-item-bottom">
              <div class="cart-item-price">£${itemTotal.toFixed(2)}</div>
              <div class="cart-item-modifiers">
                <div class="cart-item-size">
                  <span>Size:</span>
                  <select class="size-selector" onchange="updateCartItemSize(${index}, this.value)">
                    <option value="S" ${item.size === 'S' ? 'selected' : ''}>S</option>
                    <option value="M" ${item.size === 'M' ? 'selected' : ''}>M</option>
                    <option value="L" ${item.size === 'L' ? 'selected' : ''}>L</option>
                    <option value="XL" ${item.size === 'XL' ? 'selected' : ''}>XL</option>
                  </select>
                </div>
                <div class="cart-item-controls">
                  <button class="quantity-btn" onclick="updateCartItemQuantity(${index}, ${item.quantity - 1})" ${item.quantity <= 1 ? 'disabled' : ''}>
                    <i class="fas fa-minus"></i>
                  </button>
                  <span class="quantity-display">${item.quantity}</span>
                  <button class="quantity-btn" onclick="updateCartItemQuantity(${index}, ${item.quantity + 1})">
                    <i class="fas fa-plus"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    });

    const shipping = subtotal > 0 ? 0 : 0;
    const total = subtotal + shipping;

    container.innerHTML = `
      <section class="cart-items-section">
        <div class="cart-items-header">
          <h2 class="cart-items-title">Cart Items</h2>
          <div class="cart-item-count-display">${items.length} item${items.length !== 1 ? 's' : ''}</div>
        </div>
        <div id="cart-items" class="cart-items-container">${itemsHTML}</div>
      </section>
      <aside class="cart-summary-section">
        <h3 class="cart-summary-title">Order Summary</h3>
        <div class="promo-code-section">
          <label class="promo-code-label" for="promo-code-input">Promo Code</label>
          <div class="promo-code-input">
            <input type="text" placeholder="Enter promo code" id="promo-code-input" aria-label="Promo code">
            <button type="button" id="apply-promo">Apply</button>
          </div>
          <div id="promo-applied-display" style="display: none;"></div>
          <div id="promo-notification" class="promo-notification"></div>
        </div>
        <div class="cart-totals">
          <div class="cart-total-row"><span>Subtotal:</span><span id="cart-subtotal">£${subtotal.toFixed(2)}</span></div>
          <div class="cart-total-row"><span>Shipping:</span><span id="cart-shipping">FREE</span></div>
          <div class="cart-total-row"><span>Total:</span><span id="cart-total">£${total.toFixed(2)}</span></div>
        </div>
        <div class="cart-actions">
          <button class="checkout-btn" id="checkout"><i class="fas fa-credit-card"></i> Checkout</button>
          <a class="continue-shopping-btn" href="products.html"><i class="fas fa-arrow-left"></i> Continue Shopping</a>
        </div>
      </aside>
    `;

    // Add promo code functionality
    function showAppliedPromo(code, promo) {
      const promoDisplay = document.getElementById('promo-applied-display');
      promoDisplay.innerHTML = `
        <div class="promo-applied">
          <span class="promo-code">${code}</span>
          <span class="promo-description">${promo.description}</span>
          <button type="button" class="remove-promo" onclick="removePromo()">×</button>
        </div>
      `;
      promoDisplay.style.display = 'block';
      window.currentPromo = promo;
    }

    function showNotification(message, type = 'info', duration = 4000) {
       const notification = document.getElementById('promo-notification');
       const input = document.getElementById('promo-code-input');
       
       // Clear existing classes and content
       notification.className = 'promo-notification';
       notification.textContent = message;
       
       // Add type class and show
       notification.classList.add(type, 'show');
       
       // Update input styling based on type
       input.classList.remove('error', 'success');
       if (type === 'error') {
         input.classList.add('error');
       } else if (type === 'success') {
         input.classList.add('success');
       }
       
       // Auto-hide after duration
       setTimeout(() => {
         notification.classList.remove('show');
         setTimeout(() => {
           input.classList.remove('error', 'success');
         }, 300);
       }, duration);
     }

     function showPromoError(message) {
       showNotification(message, 'error');
     }

     function showPromoSuccess(message) {
       showNotification(message, 'success');
     }

    function removePromo() {
       const promoDisplay = document.getElementById('promo-applied-display');
       const removedPromo = window.currentPromo;
       
       promoDisplay.style.display = 'none';
       promoDisplay.innerHTML = '';
       window.currentPromo = null;
       updateCartTotals();
       
       if (removedPromo) {
         showNotification(`Promo code removed. You can now apply a different code.`, 'info', 3000);
       }
     }

    function updateCartTotals() {
      const items = getCart();
      let subtotal = 0;
      items.forEach(item => {
        subtotal += item.price * item.quantity;
      });
      
      let discount = 0;
      if (window.currentPromo) {
        discount = subtotal * window.currentPromo.discount;
      }
      
      const total = subtotal - discount;
      
      document.getElementById('cart-subtotal').textContent = `£${subtotal.toFixed(2)}`;
      if (discount > 0) {
        const discountRow = document.querySelector('.cart-discount-row');
        if (!discountRow) {
          const shippingRow = document.querySelector('.cart-total-row:nth-child(2)');
          const newDiscountRow = document.createElement('div');
          newDiscountRow.className = 'cart-total-row cart-discount-row';
          newDiscountRow.innerHTML = `<span>Discount:</span><span id="cart-discount">-£${discount.toFixed(2)}</span>`;
          shippingRow.parentNode.insertBefore(newDiscountRow, shippingRow.nextSibling);
        } else {
          document.getElementById('cart-discount').textContent = `-£${discount.toFixed(2)}`;
        }
      } else {
        const discountRow = document.querySelector('.cart-discount-row');
        if (discountRow) {
          discountRow.remove();
        }
      }
      document.getElementById('cart-total').textContent = `£${total.toFixed(2)}`;
    }

    // Make removePromo globally accessible
     window.removePromo = removePromo;

     // Add event listeners
     document.getElementById('apply-promo').addEventListener('click', function() {
       const promoInput = document.getElementById('promo-code-input');
       const applyButton = document.getElementById('apply-promo');
       const promoCode = promoInput.value.trim().toUpperCase();
       
       if (!promoCode) {
         showPromoError('Please enter a promo code');
         promoInput.focus();
         return;
       }
       
       // Check if promo already applied
       if (window.currentPromo) {
         showNotification('Please remove the current promo code before applying a new one', 'info');
         return;
       }
       
       // Show loading state
       applyButton.classList.add('loading');
       applyButton.disabled = true;
       promoInput.disabled = true;
       
       // Simulate API call delay for demo purposes
       setTimeout(() => {
         // Simple demo promo codes
         const validPromoCodes = {
           'SAVE10': { discount: 0.10, description: '10% off' },
           'WELCOME': { discount: 0.15, description: '15% off' },
           'SWIFT': { discount: 0.20, description: '20% off' },
           'DEMO2024': { discount: 0.25, description: '25% off' },
           'FIRST': { discount: 0.12, description: '12% off first order' }
         };
         
         // Reset loading state
         applyButton.classList.remove('loading');
         applyButton.disabled = false;
         promoInput.disabled = false;
         
         if (validPromoCodes[promoCode]) {
           showAppliedPromo(promoCode, validPromoCodes[promoCode]);
           showPromoSuccess(`Promo code "${promoCode}" applied successfully! You saved ${validPromoCodes[promoCode].description}.`);
           promoInput.value = '';
           updateCartTotals();
         } else {
           // Provide helpful error messages
           const errorMessages = [
             'Invalid promo code. Please check and try again.',
             'This promo code has expired or is not valid.',
             'Promo code not found. Try SAVE10, WELCOME, or SWIFT for demo.'
           ];
           const randomError = errorMessages[Math.floor(Math.random() * errorMessages.length)];
           showPromoError(randomError);
         }
       }, 1200); // Simulate network delay
     });
     
     // Allow Enter key to apply promo
     document.getElementById('promo-code-input').addEventListener('keypress', function(e) {
       if (e.key === 'Enter' && !e.target.disabled) {
         document.getElementById('apply-promo').click();
       }
     });
     
     // Clear error states when user starts typing
     document.getElementById('promo-code-input').addEventListener('input', function() {
       const notification = document.getElementById('promo-notification');
       if (notification.classList.contains('show')) {
         notification.classList.remove('show');
       }
       this.classList.remove('error', 'success');
     });

    // Bind checkout click
    const checkoutBtn = document.getElementById('checkout');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        if (typeof showNotification === 'function') {
          showNotification('Checkout is not implemented yet. This is a demo site.', 'info');
        }
      });
    }
  }

  // Re-render on cart changes by monkey-patching cart update functions
  function wrapCartMutations() {
    const originalRemove = window.removeFromCart;
    const originalUpdateQty = window.updateCartItemQuantity;
    const originalUpdateSize = window.updateCartItemSize;

    if (typeof originalRemove === 'function') {
      window.removeFromCart = function(index) {
        originalRemove(index);
        renderCartPage();
      };
    }
    if (typeof originalUpdateQty === 'function') {
      window.updateCartItemQuantity = function(index, qty) {
        originalUpdateQty(index, qty);
        renderCartPage();
      };
    }
    if (typeof originalUpdateSize === 'function') {
      window.updateCartItemSize = function(index, size) {
        originalUpdateSize(index, size);
        renderCartPage();
      };
    }
  }

  document.addEventListener('DOMContentLoaded', function() {
    if (typeof initializeCart === 'function') {
      // initializeCart will call updateCartCount and load storage
      initializeCart();
    }
    if (typeof loadNavigation === 'function') loadNavigation();
    if (typeof loadFooter === 'function') loadFooter();

    renderCartPage();
    wrapCartMutations();
  });
})();