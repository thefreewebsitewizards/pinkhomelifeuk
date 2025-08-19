/* Navigation Component JavaScript */

/**
 * Initialize navigation functionality
 */
function initializeNavigation() {
    setupMobileNavigation();
    setupSmoothScrolling();
    highlightActivePage();
}

/**
 * Setup Mobile Navigation
 * Handles hamburger menu toggle and mobile menu interactions with accessibility
 */
function setupMobileNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!hamburger || !navMenu) {
        console.warn('Navigation elements not found');
        return;
    }
    
    // Toggle mobile menu on hamburger click
    hamburger.addEventListener('click', () => {
        const isActive = hamburger.classList.contains('active');
        
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Update ARIA attributes
        hamburger.setAttribute('aria-expanded', !isActive);
        
        // Manage focus for accessibility
        if (!isActive) {
            // Menu is opening - focus first nav link
            setTimeout(() => {
                const firstLink = navMenu.querySelector('.nav-link');
                if (firstLink) firstLink.focus();
            }, 100);
        }
    });
    
    // Handle keyboard navigation
    hamburger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            hamburger.click();
        }
    });
    
    // Handle escape key to close menu
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            closeMobileNav();
            hamburger.focus();
        }
    });
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            closeMobileNav();
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            closeMobileNav();
        }
    });
    
    // Handle focus trap in mobile menu
    navMenu.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            const focusableElements = navMenu.querySelectorAll('.nav-link');
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];
            
            if (e.shiftKey) {
                // Shift + Tab
                if (document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement.focus();
                }
            } else {
                // Tab
                if (document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement.focus();
                }
            }
        }
    });
}

/**
 * Setup smooth scrolling for navigation links
 */
function setupSmoothScrolling() {
    // Target both navigation links and footer links
    document.querySelectorAll('.nav-link, .footer a[href*="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Check if it's an anchor link (either #section or page.html#section)
            if (href && href.includes('#')) {
                const hashIndex = href.indexOf('#');
                const targetId = href.substring(hashIndex + 1);
                const currentPage = window.location.pathname.split('/').pop() || 'index.html';
                const linkPage = href.substring(0, hashIndex) || 'index.html';
                
                // Only handle smooth scroll if we're on the same page or targeting index.html
                if (linkPage === currentPage || (linkPage === 'index.html' && currentPage === 'index.html')) {
                    e.preventDefault();
                    const targetElement = document.getElementById(targetId);
                    
                    if (targetElement) {
                        const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
                        const targetPosition = targetElement.offsetTop - headerHeight;
                        
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }
                }
            }
        });
    });
}

/**
 * Close mobile navigation menu
 * Utility function to close mobile menu from external components
 */
function closeMobileNav() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        
        // Update ARIA attributes
        hamburger.setAttribute('aria-expanded', 'false');
    }
}

/**
 * Check if mobile navigation is open
 * @returns {boolean} True if mobile nav is open
 */
function isMobileNavOpen() {
    const navMenu = document.querySelector('.nav-menu');
    return navMenu ? navMenu.classList.contains('active') : false;
}

/**
 * Highlight the active page in navigation
 * Detects current page and applies active styling to corresponding nav link
 */
function highlightActivePage() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        // Remove any existing active class
        link.classList.remove('active');
        
        const href = link.getAttribute('href');
        if (!href) return;
        
        // Extract page name from href (handle both relative and anchor links)
        let linkPage;
        if (href.includes('#')) {
            linkPage = href.split('#')[0] || 'index.html';
        } else {
            linkPage = href;
        }
        
        // Normalize page names for comparison
        const normalizedCurrentPage = currentPage === '' ? 'index.html' : currentPage;
        const normalizedLinkPage = linkPage === '' ? 'index.html' : linkPage;
        
        // Check for exact match or if we're on index and link targets home section
        if (normalizedLinkPage === normalizedCurrentPage || 
            (normalizedCurrentPage === 'index.html' && href.includes('#home'))) {
            link.classList.add('active');
        }
    });
}

// Export functions for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeNavigation,
        setupMobileNavigation,
        setupSmoothScrolling,
        closeMobileNav,
        isMobileNavOpen,
        highlightActivePage
    };
}

// Navigation is initialized manually after HTML is loaded by loadNavigation() function