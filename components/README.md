# Components Directory

This directory contains modular, reusable components extracted from the main codebase to improve maintainability and organization.

## Directory Structure

```
components/
├── README.md              # This documentation file
├── cart_page.js          # Cart functionality and management
├── footer.css            # Footer component styles
├── footer.html           # Footer HTML structure
├── modal.css             # Modal component styles (cleaned up)
├── nav.css               # Navigation component styles
├── nav.html              # Navigation bar HTML structure
├── nav.js                # Navigation functionality
└── utils.js              # Utility functions and helpers
```

## Component Overview

### HTML Components

#### `nav.html`
- **Purpose**: Navigation bar structure with logo, menu items, and mobile hamburger menu
- **Features**: Responsive design, mobile-friendly hamburger menu, cart icon
- **Usage**: Include in all pages that need navigation

#### `footer.html`
- **Purpose**: Footer section with links, social media, and company information
- **Features**: Multi-column layout, social links, responsive design
- **Usage**: Include at the bottom of all pages

#### Modal Components (Removed)
- **Note**: Modal components have been replaced with dedicated pages
- **Cart functionality**: Now handled by `cart.html` page
- **Product details**: Now handled by `pre-add-to-cart.html` page

### CSS Components

#### `nav.css`
- **Purpose**: Styles for navigation component
- **Features**: 
  - Header and navbar styling
  - Logo and navigation menu styles
  - Hamburger menu animations
  - Mobile responsive design
  - Hover effects and transitions

#### `footer.css`
- **Purpose**: Styles for footer component
- **Features**:
  - Footer layout and typography
  - Social links styling
  - Multi-column responsive grid
  - Mobile optimizations

#### `modal.css`
- **Purpose**: Previously contained modal styles (now cleaned up)
- **Status**: Modal styles removed as functionality moved to dedicated pages
- **Remaining**: Only essential button styles (size-btn, qty-btn) for general use

### JavaScript Components

#### `nav.js`
- **Purpose**: Navigation functionality and interactions
- **Features**:
  - Mobile navigation toggle
  - Smooth scrolling for navigation links
  - Menu state management
  - Accessibility support
- **Functions**:
  - `initializeNavigation()` - Initialize all navigation features
  - `setupMobileNavigation()` - Handle hamburger menu
  - `setupSmoothScrolling()` - Enable smooth scroll for nav links
  - `closeMobileNav()` - Close mobile navigation
  - `isMobileNavOpen()` - Check mobile nav state

#### `cart_page.js`
- **Purpose**: Shopping cart functionality and management
- **Features**:
  - Add/remove items from cart
  - Quantity and size management
  - Promo code system
  - Cart display and animations
  - Local cart state management
- **Functions**:
  - `initializeCart()` - Initialize cart functionality
  - `addToCart(button)` - Add product to cart
  - `removeFromCart(index)` - Remove item from cart
  - `updateCartItemQuantity(index, quantity)` - Update item quantity
  - `updateCartItemSize(index, size)` - Update item size
  - `applyPromoCode()` - Apply promotional codes
  - Modal functions removed - functionality moved to dedicated pages
  - `getCart()` / `getCartTotal()` - Cart data access

#### `utils.js`
- **Purpose**: Common utility functions and helpers
- **Features**:
  - Notification system
  - Form validation
  - Data formatting
  - DOM utilities
  - Performance optimizations
- **Functions**:
  - `showNotification(message, type)` - Display notifications
  - `debounce(func, wait)` - Debounce function calls
  - `throttle(func, limit)` - Throttle function calls
  - `validateEmail(email)` - Email validation
  - `formatPrice(price)` - Price formatting
  - `smoothScrollTo(target)` - Smooth scrolling
  - `copyToClipboard(text)` - Clipboard operations
  - `ArrayUtils` - Array manipulation utilities

## Usage Instructions

### Including Components in HTML Pages

1. **CSS Components**: Link the component CSS files in your HTML head:
```html
<link rel="stylesheet" href="components/nav.css">
<link rel="stylesheet" href="components/footer.css">
<link rel="stylesheet" href="components/modal.css">
```

2. **HTML Components**: Include component HTML using server-side includes or JavaScript:
```html
<!-- Navigation -->
<div id="navigation-placeholder"></div>

<!-- Footer -->
<div id="footer-placeholder"></div>

<!-- Modals -->
<div id="cart-modal-placeholder"></div>
```

3. **JavaScript Components**: Include component JS files before closing body tag:
```html
<script src="components/utils.js"></script>
<script src="components/nav.js"></script>
<script src="components/cart.js"></script>
```

### Component Dependencies

- **nav.js** depends on: `utils.js` (for notifications)
- **cart.js** depends on: `utils.js` (for notifications and utilities)
- **All components** depend on: Font Awesome icons, main CSS variables

### Initialization

Components auto-initialize when the DOM is loaded, but you can also manually initialize:

```javascript
// Manual initialization
document.addEventListener('DOMContentLoaded', function() {
    initializeUtils();
    initializeNavigation();
    initializeCart();
});
```

## Customization

### CSS Variables
Components use CSS custom properties that can be overridden:

```css
:root {
    --primary-color: #ff69b4;
    --secondary-color: #9d4edd;
    --text-color: #333;
    --background-color: #fff;
    /* ... other variables */
}
```

### JavaScript Configuration
Components can be configured by modifying their initialization:

```javascript
// Example: Custom promo codes
const customPromoCodes = {
    'CUSTOM10': { discount: 0.10, type: 'percentage', description: '10% off' }
};
```

## Browser Support

- **Modern Browsers**: Full support (Chrome 60+, Firefox 55+, Safari 12+, Edge 79+)
- **Legacy Support**: Graceful degradation for older browsers
- **Mobile**: Optimized for touch devices and responsive design

## Performance Considerations

- Components use debouncing for scroll events
- Lazy loading for non-critical functionality
- Minimal DOM manipulation
- CSS animations over JavaScript animations
- Efficient event delegation

## Accessibility Features

- Keyboard navigation support
- ARIA labels and roles
- Focus management
- Screen reader compatibility
- High contrast support

## Future Enhancements

- [ ] Add TypeScript definitions
- [ ] Implement Web Components (Custom Elements)
- [ ] Add unit tests
- [ ] Create Storybook documentation
- [ ] Add internationalization support
- [ ] Implement lazy loading for components

## Contributing

When modifying components:

1. Maintain backward compatibility
2. Update this documentation
3. Test across different browsers
4. Follow existing code style
5. Consider accessibility impact

## License

These components are part of the Shimmering Design Studio website and follow the same licensing terms as the main project.