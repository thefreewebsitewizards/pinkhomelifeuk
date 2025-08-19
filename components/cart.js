/**
 * Cart Component - Handles shopping cart functionality
 * Includes cart display, item management, and animations
 */

// Cart data
let cart = [];

/**
 * Save cart data to localStorage
 */
function saveCartToStorage() {
    try {
        localStorage.setItem('pinkhomelife_cart', JSON.stringify(cart));
    } catch (error) {
        console.warn('Failed to save cart to localStorage:', error);
    }
}

/**
 * Load cart data from localStorage
 */
function loadCartFromStorage() {
    try {
        const savedCart = localStorage.getItem('pinkhomelife_cart');
        if (savedCart) {
            cart = JSON.parse(savedCart);
        }
    } catch (error) {
        console.warn('Failed to load cart from localStorage:', error);
        cart = []; // Reset to empty cart if loading fails
    }
}

/**
 * Initialize cart functionality
 */
function initializeCart() {
    loadCartFromStorage();
    setupCartFunctionality();
    updateCartCount();
    updateCartDisplay();
}

/**
 * Setup cart event listeners and functionality
 */
function setupCartFunctionality() {
    const cartIcon = document.querySelector('.cart-container');
    const cartModal = document.getElementById('cart-modal') || document.getElementById('cartModal');
    const closeModal = document.querySelector('.close') || document.querySelector('.cart-close-btn');
    const continueShoppingBtn = document.getElementById('continue-shopping') || document.querySelector('.continue-shopping-btn');
    
    // Open cart modal
    if (cartIcon && cartModal) {
        cartIcon.addEventListener('click', () => {
            cartModal.style.display = 'block';
            updateCartDisplay();
        });
    }
    
    // Close cart modal
    if (closeModal && cartModal) {
        closeModal.addEventListener('click', () => {
            cartModal.style.display = 'none';
        });
    }
    
    if (continueShoppingBtn && cartModal) {
        continueShoppingBtn.addEventListener('click', () => {
            cartModal.style.display = 'none';
        });
    }
    
    // Close modal when clicking outside
    if (cartModal) {
        window.addEventListener('click', (e) => {
            if (e.target === cartModal) {
                cartModal.style.display = 'none';
            }
        });
    }
    
    // Add to cart buttons - only add listeners to buttons without onclick handlers
    document.querySelectorAll('.add-to-cart:not([onclick])').forEach(btn => {
        btn.addEventListener('click', function() {
            addToCart(this);
        });
    });
    

}

/**
 * Add product to cart
 * @param {HTMLElement} button - The add to cart button element
 */
function addToCart(button) {
    const productCard = button.closest('.product-card, .product-details');
    let productName, productPrice, productSize, productQuantity, productImage;
    
    if (productCard.classList.contains('product-details')) {
        // Product of the month section
        productName = productCard.querySelector('h3').textContent;
        productPrice = parseFloat(productCard.querySelector('.price').textContent.replace('£', ''));
        const selectedSize = productCard.querySelector('.size-btn.selected');
        productSize = selectedSize ? selectedSize.textContent : 'M';
        productQuantity = parseInt(productCard.querySelector('.quantity').textContent);
        // For Product of the Month, look for image in sibling .product-image element
        const productShowcase = productCard.closest('.product-showcase');
        const productImageElement = productShowcase ? productShowcase.querySelector('.product-image img') : null;
        productImage = productImageElement ? productImageElement.src : null;
    } else {
        // Regular product card
        productName = productCard.querySelector('h4').textContent;
        productPrice = parseFloat(productCard.querySelector('.price').textContent.replace('£', ''));
        productSize = 'M'; // Default size
        productQuantity = 1;
        productImage = productCard.querySelector('img') ? productCard.querySelector('img').src : null;
    }
    
    // Check if product already exists in cart
    const existingItem = cart.find(item => 
        item.name === productName && item.size === productSize
    );
    
    if (existingItem) {
        existingItem.quantity += productQuantity;
    } else {
        cart.push({
            name: productName,
            price: productPrice,
            size: productSize,
            quantity: productQuantity,
            image: productImage
        });
    }
    
    saveCartToStorage();
    updateCartCount();
    showAddToCartAnimation(button);
    
    // Show success message
    if (typeof showNotification === 'function') {
        showNotification('Product added to cart! ✨');
    }
}

/**
 * Update cart count display
 */
function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = totalItems;
        
        // Add bounce animation
        cartCount.style.transform = 'scale(1.3)';
        setTimeout(() => {
            cartCount.style.transform = 'scale(1)';
        }, 200);
    }
}

/**
 * Update cart display in modal
 */
function updateCartDisplay() {
    const cartItems = document.getElementById('cart-items');
    const cartItemCount = document.getElementById('cart-item-count');
    const cartSubtotal = document.getElementById('cart-subtotal');
    const cartTotal = document.getElementById('cart-total');
    
    if (!cartItems) return;
    
    // Update cart item count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartItemCount) {
        cartItemCount.textContent = totalItems;
    }
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <div class="cart-empty-icon">
                    <i class="fas fa-shopping-bag"></i>
                </div>
                <h3 class="cart-empty-title">Your cart is empty</h3>
                <p class="cart-empty-message">Discover our beautiful collection and add some items to your cart.</p>
            </div>
        `;
        if (cartSubtotal) cartSubtotal.textContent = '£0.00';
        if (cartTotal) cartTotal.textContent = '£0.00';
        return;
    }
    
    let itemsHTML = '';
    let subtotal = 0;
    
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        // Generate a placeholder image or use a default one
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
    
    cartItems.innerHTML = itemsHTML;
    
    // Calculate shipping
    let shipping = subtotal >= 50 ? 0 : 4.99;
    const total = subtotal + shipping;
    
    // Update summary
    if (cartSubtotal) cartSubtotal.textContent = `£${subtotal.toFixed(2)}`;
    if (cartTotal) cartTotal.textContent = `£${total.toFixed(2)}`;
    
    // Update shipping display
    const shippingElement = document.getElementById('cart-shipping');
    if (shippingElement) {
        if (shipping === 0) {
            shippingElement.textContent = 'FREE';
            shippingElement.style.color = '#28a745';
        } else {
            shippingElement.textContent = `£${shipping.toFixed(2)}`;
            shippingElement.style.color = '#666';
        }
    }
    
    // Add smooth animation for cart updates
    cartItems.style.opacity = '0';
    setTimeout(() => {
        cartItems.style.opacity = '1';
    }, 100);
}

/**
 * Remove item from cart
 * @param {number} index - Index of item to remove
 */
function removeFromCart(index) {
    cart.splice(index, 1);
    saveCartToStorage();
    updateCartCount();
    updateCartDisplay();
    if (typeof showNotification === 'function') {
        showNotification('Item removed from cart');
    }
}

/**
 * Update cart item quantity
 * @param {number} index - Index of item to update
 * @param {number} newQuantity - New quantity value
 */
function updateCartItemQuantity(index, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(index);
        return;
    }
    
    cart[index].quantity = newQuantity;
    saveCartToStorage();
    updateCartCount();
    updateCartDisplay();
    if (typeof showNotification === 'function') {
        showNotification('Quantity updated');
    }
}

/**
 * Update cart item size
 * @param {number} index - Index of item to update
 * @param {string} newSize - New size value
 */
function updateCartItemSize(index, newSize) {
    const item = cart[index];
    
    // Check if an item with the same name and new size already exists
    const existingItemIndex = cart.findIndex((cartItem, i) => 
        i !== index && cartItem.name === item.name && cartItem.size === newSize
    );
    
    if (existingItemIndex !== -1) {
        // Merge with existing item
        cart[existingItemIndex].quantity += item.quantity;
        cart.splice(index, 1);
        saveCartToStorage();
        if (typeof showNotification === 'function') {
            showNotification('Items merged - same product and size combined');
        }
    } else {
        // Update the size
        cart[index].size = newSize;
        saveCartToStorage();
        if (typeof showNotification === 'function') {
            showNotification('Size updated successfully!', 'success');
        }
    }
    
    updateCartCount();
    updateCartDisplay();
}



/**
 * Open cart modal with animation
 */
function openCartModal() {
    const modal = document.getElementById('cart-modal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Add entrance animation
        const modalContent = modal.querySelector('.modal-content');
        if (modalContent) {
            modalContent.style.transform = 'scale(0.8) translateY(-50px)';
            modalContent.style.opacity = '0';
            
            setTimeout(() => {
                modalContent.style.transform = 'scale(1) translateY(0)';
                modalContent.style.opacity = '1';
            }, 50);
        }
    }
}

/**
 * Close cart modal with animation
 */
function closeCartModal() {
    const modal = document.getElementById('cart-modal');
    if (modal) {
        const modalContent = modal.querySelector('.modal-content');
        if (modalContent) {
            modalContent.style.transform = 'scale(0.8) translateY(-50px)';
            modalContent.style.opacity = '0';
            
            setTimeout(() => {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }, 200);
        } else {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }
}

/**
 * Show add to cart animation
 * @param {HTMLElement} button - The button element to animate
 */
function showAddToCartAnimation(button) {
    button.style.transform = 'scale(0.95)';
    button.style.background = 'linear-gradient(45deg, #4CAF50, #45a049)';
    button.innerHTML = '<i class="fas fa-check"></i> Added!';
    
    setTimeout(() => {
        button.style.transform = 'scale(1)';
        button.style.background = 'linear-gradient(45deg, #ff69b4, #9d4edd)';
        if (button.classList.contains('buy-now-btn')) {
            button.innerHTML = '<i class="fas fa-shopping-cart"></i> Buy Now';
        } else {
            button.innerHTML = 'Add to Cart';
        }
    }, 1500);
}

/**
 * Get cart data
 * @returns {Array} Current cart items
 */
function getCart() {
    return cart;
}

/**
 * Get cart total
 * @returns {number} Total cart value
 */
function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

/**
 * Clear cart
 */
function clearCart() {
    cart = [];
    updateCartCount();
    updateCartDisplay();
}

// Export functions for global access
if (typeof window !== 'undefined') {
    window.initializeCart = initializeCart;
    window.addToCart = addToCart;
    window.removeFromCart = removeFromCart;
    window.updateCartItemQuantity = updateCartItemQuantity;
    window.updateCartItemSize = updateCartItemSize;
    window.openCartModal = openCartModal;
    window.closeCartModal = closeCartModal;
    window.getCart = getCart;
    window.getCartTotal = getCartTotal;
    window.clearCart = clearCart;
}

// Initialize cart when DOM is loaded
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', initializeCart);
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeCart,
        addToCart,
        removeFromCart,
        updateCartItemQuantity,
        updateCartItemSize,
        openCartModal,
        closeCartModal,
        getCart,
        getCartTotal,
        clearCart
    };
}