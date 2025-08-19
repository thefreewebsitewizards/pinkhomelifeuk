// Pre-Add-to-Cart Page Script
(function() {
  function getQueryParam(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name);
  }

  function renderError(message) {
    const container = document.getElementById('pre-add-content');
    if (!container) return;
    container.innerHTML = `
      <div class="error-state">
        <div class="error-icon"><i class="fas fa-exclamation-triangle"></i></div>
        <h2 class="error-title">We couldn't load this product</h2>
        <p class="error-message">${message || 'Please go back and try again.'}</p>
        <a class="btn btn-secondary" href="products.html"><i class="fas fa-arrow-left"></i> Back to Products</a>
      </div>
    `;
  }

  function getProductFromParams() {
    // Expected params: id, name, price, image, sizes (comma-separated), description
    const id = getQueryParam('id');
    const name = getQueryParam('name');
    const price = parseFloat(getQueryParam('price'));
    const image = getQueryParam('image');
    const description = getQueryParam('description') || 'Premium quality product to elevate your style.';
    const sizesParam = getQueryParam('sizes');
    const sizes = sizesParam ? sizesParam.split(',') : ['S','M','L','XL'];

    if (!name || !price || Number.isNaN(price)) return null;
    return { id, name, price, image, description, sizes };
  }

  function renderProduct(product) {
    const container = document.getElementById('pre-add-content');
    if (!container) return;

    container.innerHTML = `
      <div class="pre-add-header">
        <h1 class="pre-add-title">Review Product Details</h1>
        <p class="pre-add-subtitle">Confirm options before adding to your cart</p>
      </div>
      <div class="product-showcase">
        <div class="product-image-section">
          <img class="product-image" src="${product.image || 'images/Product3.png'}" alt="${product.name}">
        </div>
        <div class="product-details-section">
          <h2 class="product-name">${product.name}</h2>
          <p class="product-description">${product.description}</p>
          <div class="product-price">£${product.price.toFixed(2)}</div>
          <div class="product-options">
            <div class="option-group">
              <label class="option-label">Size:</label>
              <div class="size-options" id="size-options">
                ${product.sizes.map(s => `<button class="size-btn" data-size="${s}">${s}</button>`).join('')}
              </div>
            </div>
            <div class="option-group">
              <label class="option-label">Quantity:</label>
              <div class="quantity-selector">
                <div class="quantity-controls">
                  <button class="qty-btn minus" id="qty-minus">-</button>
                  <span class="quantity-display" id="qty-display">1</span>
                  <button class="qty-btn plus" id="qty-plus">+</button>
                </div>
              </div>
            </div>
          </div>
          <div class="action-buttons">
            <a href="products.html" class="btn btn-secondary"><i class="fas fa-arrow-left"></i> Cancel</a>
            <button class="btn btn-primary" id="confirm-add"><i class="fas fa-shopping-cart"></i> Add to Cart</button>
          </div>
        </div>
      </div>
    `;

    // Initialize size selection default to M if available
    const sizeButtons = container.querySelectorAll('.size-btn');
    let defaultSelected = false;
    sizeButtons.forEach(btn => {
      btn.addEventListener('click', function() {
        sizeButtons.forEach(b => b.classList.remove('selected'));
        this.classList.add('selected');
      });
      if (btn.textContent.trim() === 'M') {
        btn.classList.add('selected');
        defaultSelected = true;
      }
    });
    if (!defaultSelected && sizeButtons[0]) sizeButtons[0].classList.add('selected');

    // Quantity controls
    const qtyDisplay = document.getElementById('qty-display');
    document.getElementById('qty-minus').addEventListener('click', () => {
      const current = Math.max(1, parseInt(qtyDisplay.textContent) - 1);
      qtyDisplay.textContent = current;
    });
    document.getElementById('qty-plus').addEventListener('click', () => {
      const current = parseInt(qtyDisplay.textContent) + 1;
      qtyDisplay.textContent = current;
    });

    // Confirm add to cart
    document.getElementById('confirm-add').addEventListener('click', () => {
      const selectedBtn = container.querySelector('.size-btn.selected');
      const size = selectedBtn ? selectedBtn.getAttribute('data-size') : 'M';
      const quantity = parseInt(qtyDisplay.textContent) || 1;

      // Use existing addToCart by crafting a temporary element context or push directly
      if (typeof window !== 'undefined' && typeof getCart === 'function') {
        // Push directly into cart array via exposed functions
        const items = getCart();
        // We cannot modify the returned array safely, so use provided functions in cart_page.js
        // cart.js exposes addToCart(button) expecting DOM; instead emulate storage update
        // Fallback: construct cart item and update via localStorage functions if available
        if (Array.isArray(items)) {
          // Direct push to internal cart is not available, use window.addToCartFromPage if provided
        }
      }

      // Directly update using available global functions in cart.js
      if (typeof window !== 'undefined') {
        // Access internal API via window: getCart, saveCartToStorage, updateCartCount
        // We do not have a public API to add arbitrary item, so emulate:
        if (window.getCart && window.updateCartCount) {
          // Try to read the cart via getCart and then update using localStorage helpers
          const currentCart = window.getCart();
          // Avoid duplicates with same name/size
          const existing = currentCart.find(i => i.name === product.name && i.size === size);
          if (existing) {
            existing.quantity += quantity;
          } else {
            currentCart.push({ name: product.name, price: product.price, size, quantity, image: product.image });
          }
          if (typeof window.localStorage !== 'undefined') {
            try {
              localStorage.setItem('pinkhomelife_cart', JSON.stringify(currentCart));
            } catch (e) {}
          }
          window.updateCartCount();
          if (typeof window.showNotification === 'function') {
            window.showNotification(`${quantity}× ${product.name} (Size ${size}) added to cart! ✨`, 'success');
          }
          // Navigate to cart page
          window.location.href = 'cart.html';
        }
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function() {
    if (typeof loadNavigation === 'function') loadNavigation();
    if (typeof loadFooter === 'function') loadFooter();

    const product = getProductFromParams();
    if (!product) {
      renderError('Missing or invalid product details.');
      return;
    }
    renderProduct(product);
  });
})();