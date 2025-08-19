/**
 * Utility Functions - Common helper functions and utilities
 * Includes notifications, debouncing, validation, and other utility functions
 */

/**
 * Enhanced notification system
 * @param {string} message - The notification message
 * @param {string} type - The notification type (info, success, error, warning)
 */
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close" aria-label="Close notification" title="Close">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 10000;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 8px 25px rgba(0,0,0,0.2);
        transform: translateX(100%);
        transition: all 0.3s ease;
        font-weight: 500;
        max-width: 300px;
    `;
    
    // Add close button functionality
    const closeButton = notification.querySelector('.notification-close');
    const dismissNotification = () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    };
    
    closeButton.addEventListener('click', dismissNotification);
    
    // Keyboard accessibility for close button
    closeButton.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            dismissNotification();
        }
    });
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto-dismiss after 3 seconds (can be overridden by manual close)
    const autoCloseTimeout = setTimeout(() => {
        if (notification.parentNode) {
            dismissNotification();
        }
    }, 3000);
    
    // Clear auto-close timeout if manually closed
    closeButton.addEventListener('click', () => {
        clearTimeout(autoCloseTimeout);
    });
}

/**
 * Get notification icon based on type
 * @param {string} type - The notification type
 * @returns {string} Font Awesome icon class
 */
function getNotificationIcon(type) {
    switch(type) {
        case 'success': return 'fa-check-circle';
        case 'error': return 'fa-exclamation-circle';
        case 'warning': return 'fa-exclamation-triangle';
        default: return 'fa-info-circle';
    }
}

/**
 * Get notification color based on type
 * @param {string} type - The notification type
 * @returns {string} CSS color value
 */
function getNotificationColor(type) {
    switch(type) {
        case 'success': return '#28a745';
        case 'error': return '#dc3545';
        case 'warning': return '#ffc107';
        default: return '#17a2b8';
    }
}

/**
 * Debounce function to limit function calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function to limit function calls
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} Throttled function
 */
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Format price with currency symbol
 * @param {number} price - Price value
 * @param {string} currency - Currency symbol (default: £)
 * @returns {string} Formatted price string
 */
function formatPrice(price, currency = '£') {
    return `${currency}${price.toFixed(2)}`;
}

/**
 * Parse price from string
 * @param {string} priceString - Price string to parse
 * @returns {number} Parsed price value
 */
function parsePrice(priceString) {
    return parseFloat(priceString.replace(/[^\d.-]/g, ''));
}

/**
 * Validate email address
 * @param {string} email - Email address to validate
 * @returns {boolean} True if valid email
 */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate phone number
 * @param {string} phone - Phone number to validate
 * @returns {boolean} True if valid phone number
 */
function validatePhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
}

/**
 * Format phone number
 * @param {string} phone - Phone number to format
 * @returns {string} Formatted phone number
 */
function formatPhoneNumber(phone) {
    const cleaned = phone.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
        return `(${match[1]}) ${match[2]}-${match[3]}`;
    }
    return phone;
}

/**
 * Generate unique ID
 * @returns {string} Unique identifier
 */
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

/**
 * Generate UUID v4
 * @returns {string} UUID v4 string
 */
function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

/**
 * Capitalize first letter of string
 * @param {string} str - String to capitalize
 * @returns {string} Capitalized string
 */
function capitalizeFirstLetter(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} length - Maximum length
 * @param {string} suffix - Suffix to add (default: ...)
 * @returns {string} Truncated text
 */
function truncateText(text, length, suffix = '...') {
    if (text.length <= length) return text;
    return text.substring(0, length) + suffix;
}

/**
 * Slugify string for URLs
 * @param {string} str - String to slugify
 * @returns {string} Slugified string
 */
function slugify(str) {
    return str
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

/**
 * Deep clone object
 * @param {*} obj - Object to clone
 * @returns {*} Cloned object
 */
function deepClone(obj) {
    if (obj === null || typeof obj !== 'object') return obj;
    if (obj instanceof Date) return new Date(obj.getTime());
    if (obj instanceof Array) return obj.map(item => deepClone(item));
    if (typeof obj === 'object') {
        const clonedObj = {};
        for (const key in obj) {
            if (obj.hasOwnProperty(key)) {
                clonedObj[key] = deepClone(obj[key]);
            }
        }
        return clonedObj;
    }
}

/**
 * Check if element is in viewport
 * @param {HTMLElement} element - Element to check
 * @returns {boolean} True if element is in viewport
 */
function isElementInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

/**
 * Smooth scroll to element
 * @param {HTMLElement|string} target - Element or selector to scroll to
 * @param {number} offset - Offset from top (default: 0)
 */
function smoothScrollTo(target, offset = 0) {
    const element = typeof target === 'string' ? document.querySelector(target) : target;
    if (element) {
        const targetPosition = element.offsetTop - offset;
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

/**
 * Scroll to top of page
 */
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

/**
 * Get URL parameters
 * @param {string} param - Parameter name
 * @returns {string|null} Parameter value or null
 */
function getUrlParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

/**
 * Set URL parameter
 * @param {string} param - Parameter name
 * @param {string} value - Parameter value
 */
function setUrlParam(param, value) {
    const url = new URL(window.location);
    url.searchParams.set(param, value);
    window.history.pushState({}, '', url);
}

/**
 * Remove URL parameter
 * @param {string} param - Parameter name to remove
 */
function removeUrlParam(param) {
    const url = new URL(window.location);
    url.searchParams.delete(param);
    window.history.pushState({}, '', url);
}

/**
 * Get cookie value
 * @param {string} name - Cookie name
 * @returns {string|null} Cookie value or null
 */
function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
}

/**
 * Set cookie
 * @param {string} name - Cookie name
 * @param {string} value - Cookie value
 * @param {number} days - Expiration in days
 */
function setCookie(name, value, days = 7) {
    const expires = new Date();
    expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
    document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/`;
}

/**
 * Delete cookie
 * @param {string} name - Cookie name to delete
 */
function deleteCookie(name) {
    document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`;
}

/**
 * Copy text to clipboard
 * @param {string} text - Text to copy
 * @returns {Promise<boolean>} Success status
 */
async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (err) {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        return true;
    }
}

/**
 * Format date
 * @param {Date|string} date - Date to format
 * @param {string} format - Format string (default: 'YYYY-MM-DD')
 * @returns {string} Formatted date string
 */
function formatDate(date, format = 'YYYY-MM-DD') {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    
    return format
        .replace('YYYY', year)
        .replace('MM', month)
        .replace('DD', day);
}

/**
 * Get random color
 * @returns {string} Random hex color
 */
function getRandomColor() {
    return '#' + Math.floor(Math.random() * 16777215).toString(16);
}

/**
 * Check if value is empty
 * @param {*} value - Value to check
 * @returns {boolean} True if empty
 */
function isEmpty(value) {
    if (value == null) return true;
    if (typeof value === 'string' || Array.isArray(value)) return value.length === 0;
    if (typeof value === 'object') return Object.keys(value).length === 0;
    return false;
}

/**
 * Array utility functions
 */
const ArrayUtils = {
    /**
     * Remove duplicates from array
     * @param {Array} arr - Array to process
     * @returns {Array} Array without duplicates
     */
    unique: (arr) => [...new Set(arr)],
    
    /**
     * Shuffle array
     * @param {Array} arr - Array to shuffle
     * @returns {Array} Shuffled array
     */
    shuffle: (arr) => {
        const shuffled = [...arr];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    },
    
    /**
     * Chunk array into smaller arrays
     * @param {Array} arr - Array to chunk
     * @param {number} size - Chunk size
     * @returns {Array} Array of chunks
     */
    chunk: (arr, size) => {
        const chunks = [];
        for (let i = 0; i < arr.length; i += size) {
            chunks.push(arr.slice(i, i + size));
        }
        return chunks;
    },
    
    /**
     * Get random element from array
     * @param {Array} arr - Array to pick from
     * @returns {*} Random element
     */
    random: (arr) => arr[Math.floor(Math.random() * arr.length)]
};

/**
 * Initialize utility functions
 */
function initializeUtils() {
    // Add touch support detection
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
        
        // Add touch-specific styles
        const touchStyle = document.createElement('style');
        touchStyle.textContent = `
            .touch-device .product-card:hover {
                transform: none;
            }
            
            .touch-device .btn:hover {
                transform: none;
            }
            
            .touch-device .btn:active {
                transform: scale(0.95);
            }
        `;
        document.head.appendChild(touchStyle);
    }
    
    // Add keyboard navigation support
    document.addEventListener('keydown', (e) => {
        // ESC key closes modals
        if (e.key === 'Escape') {
            const modals = document.querySelectorAll('.modal[style*="block"]');
            modals.forEach(modal => {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
        }
    });
    
    // Add focus management for accessibility
    document.querySelectorAll('.btn, .nav-link, .size-btn, .qty-btn').forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid #ff69b4';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
}

// Export functions for global access
if (typeof window !== 'undefined') {
    window.showNotification = showNotification;
    window.getNotificationIcon = getNotificationIcon;
    window.getNotificationColor = getNotificationColor;
    window.debounce = debounce;
    window.throttle = throttle;
    window.formatPrice = formatPrice;
    window.parsePrice = parsePrice;
    window.validateEmail = validateEmail;
    window.validatePhone = validatePhone;
    window.formatPhoneNumber = formatPhoneNumber;
    window.generateId = generateId;
    window.generateUUID = generateUUID;
    window.capitalizeFirstLetter = capitalizeFirstLetter;
    window.truncateText = truncateText;
    window.slugify = slugify;
    window.deepClone = deepClone;
    window.isElementInViewport = isElementInViewport;
    window.smoothScrollTo = smoothScrollTo;
    window.scrollToTop = scrollToTop;
    window.getUrlParam = getUrlParam;
    window.setUrlParam = setUrlParam;
    window.removeUrlParam = removeUrlParam;
    window.getCookie = getCookie;
    window.setCookie = setCookie;
    window.deleteCookie = deleteCookie;
    window.copyToClipboard = copyToClipboard;
    window.formatDate = formatDate;
    window.getRandomColor = getRandomColor;
    window.isEmpty = isEmpty;
    window.ArrayUtils = ArrayUtils;
    window.initializeUtils = initializeUtils;
}

// Initialize utils when DOM is loaded
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', initializeUtils);
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        showNotification,
        getNotificationIcon,
        getNotificationColor,
        debounce,
        throttle,
        formatPrice,
        parsePrice,
        validateEmail,
        validatePhone,
        formatPhoneNumber,
        generateId,
        generateUUID,
        capitalizeFirstLetter,
        truncateText,
        slugify,
        deepClone,
        isElementInViewport,
        smoothScrollTo,
        scrollToTop,
        getUrlParam,
        setUrlParam,
        removeUrlParam,
        getCookie,
        setCookie,
        deleteCookie,
        copyToClipboard,
        formatDate,
        getRandomColor,
        isEmpty,
        ArrayUtils,
        initializeUtils
    };
}