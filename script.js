// Global Variables
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const dots = document.querySelectorAll('.dot');

// Page Transition System
class PageTransition {
    constructor() {
        this.overlay = null;
        this.isTransitioning = false;
        this.init();
    }

    init() {
        // Create transition overlay
        this.overlay = document.createElement('div');
        this.overlay.className = 'page-transition-overlay';
        document.body.appendChild(this.overlay);

        // Wrap page content
        const body = document.body;
        const pageContent = document.createElement('div');
        pageContent.className = 'page-content';
        
        // Move all body children to page content wrapper
        while (body.firstChild && body.firstChild !== this.overlay) {
            pageContent.appendChild(body.firstChild);
        }
        body.insertBefore(pageContent, this.overlay);

        this.setupNavigationListeners();
    }

    setupNavigationListeners() {
        // Handle all navigation links
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a[href]');
            if (link && this.shouldTransition(link)) {
                e.preventDefault();
                this.navigateWithTransition(link.href);
            }
        });
    }

    shouldTransition(link) {
        const href = link.getAttribute('href');
        // Check for reduced motion preference
        const prefersReducedMotion = window.matchMedia && 
                                    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        if (prefersReducedMotion) {
            return false; // Skip transitions if user prefers reduced motion
        }
        
        // Only transition for internal pages
        return href && 
               !href.startsWith('#') && 
               !href.startsWith('mailto:') && 
               !href.startsWith('tel:') && 
               !href.startsWith('http') &&
               !href.startsWith('javascript:') &&
               !this.isTransitioning;
    }

    async navigateWithTransition(url) {
        if (this.isTransitioning) return;
        
        this.isTransitioning = true;
        const pageContent = document.querySelector('.page-content');
        
        try {
            // Fade out current page
            pageContent.classList.add('fade-out');
            this.overlay.classList.add('active');
            
            // Wait for enhanced fade out animation (increased from 400ms to 700ms)
            await this.wait(700);
            
            // Navigate to new page
            window.location.href = url;
            
        } catch (error) {
            console.error('Page transition error:', error);
            // Fallback to direct navigation
            window.location.href = url;
        }
    }

    fadeInPage() {
        const pageContent = document.querySelector('.page-content');
        const overlay = document.querySelector('.page-transition-overlay');
        
        if (pageContent && overlay) {
            // Start with content hidden
            pageContent.classList.add('fade-out');
            
            // Fade in after a short delay (increased for smoother experience)
            setTimeout(() => {
                overlay.classList.remove('active');
                pageContent.classList.remove('fade-out');
                pageContent.classList.add('fade-in');
                this.isTransitioning = false;
            }, 150);
        }
    }

    wait(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize page transitions
let pageTransition;

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
    setupEventListeners();
    handleLoadingScreen();
    // Note: startAnimations() is called from handleLoadingScreen() after loading screen completes
    
    // Initialize page transitions
    pageTransition = new PageTransition();
    
    // Fade in the current page
    setTimeout(() => {
        if (pageTransition) {
            pageTransition.fadeInPage();
        }
    }, 100);
});

// Initialize Website
function initializeWebsite() {
    // Initialize carousel
    if (slides.length > 0) {
        showSlide(0);
        startCarouselAutoplay();
    }
    
    // Initialize cursor trail
    setupCursorTrail();
    
    // Note: setupIntersectionObserver() is called from startAnimations() after loading screen completes
    
    // Mobile navigation is handled by nav.js
    
    // Initialize product interactions
    setupProductInteractions();
    
    // Cart functionality is handled by components/cart.js
    
    // Initialize newsletter form

    
    // Search functionality removed - products accessible via Collections link
}

// Handle Loading Screen
function handleLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    
    // Check if loading screen element exists (only on index.html)
    if (!loadingScreen) {
        // Start animations immediately if no loading screen
        startAnimations();
        return;
    }
    
    // Check if user has already seen the loading screen in this session
    const hasSeenLoading = sessionStorage.getItem('hasSeenLoadingScreen');
    
    if (hasSeenLoading) {
        // Hide loading screen immediately if already seen
        loadingScreen.style.display = 'none';
        // Start animations immediately since loading screen is skipped
        startAnimations();
        return;
    }
    
    // Mark that user has seen the loading screen
    sessionStorage.setItem('hasSeenLoadingScreen', 'true');
    
    // Hide loading screen after 2 seconds
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            // Start animations after loading screen fully completes
            startAnimations();
        }, 500);
    }, 2000);
}

// Setup Event Listeners
function setupEventListeners() {
    // Carousel dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => showSlide(index));
    });
    
    // Smooth scrolling for navigation links is handled by nav.js
    
    // Header scroll effect
    window.addEventListener('scroll', handleHeaderScroll);
    
    // Window resize handler
    window.addEventListener('resize', handleWindowResize);
    
    // Setup hero buttons functionality
    setupHeroButtons();
    
    // Setup quick view functionality
    setupQuickViewFunctionality();
    
    // Setup modal functionality
    // Modal functionality removed - now handled by dedicated pages
    
    // Setup default size selection
    setupDefaultSizeSelection();
}

// Setup Cursor Trail
function setupCursorTrail() {
    const cursorTrail = document.querySelector('.cursor-trail');
    if (!cursorTrail) return; // Exit if cursor trail element doesn't exist
    
    let mouseX = 0, mouseY = 0;
    let trailX = 0, trailY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorTrail.style.opacity = '1';
        // Create a tiny sparkle on move
        const s = document.createElement('div');
        s.className = Math.random() > 0.5 ? 'sparkle sparkle-alt' : 'sparkle';
        s.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            left: ${mouseX}px;
            top: ${mouseY}px;
            background-image: url('images/glitter icon/${Math.random() > 0.5 ? 'sparkle2.svg' : 'sparkle.svg'}');
            background-size: contain;
            background-repeat: no-repeat;
            background-position: center;
            pointer-events: none;
            opacity: 0.9;
            filter: var(--sparkle-filter-cursor);
            animation: sparkle 1.2s ease-out forwards;
            transform: translate(-50%, -50%);
            z-index: 9999;
        `;
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 1200);
    });
    
    document.addEventListener('mouseleave', () => {
        cursorTrail.style.opacity = '0';
    });
    
    function animateCursorTrail() {
        trailX += (mouseX - trailX) * 0.1;
        trailY += (mouseY - trailY) * 0.1;
        
        cursorTrail.style.left = trailX + 'px';
        cursorTrail.style.top = trailY + 'px';
        
        requestAnimationFrame(animateCursorTrail);
    }
    
    animateCursorTrail();
}

// Mobile navigation functionality moved to nav.js

// Setup Product Interactions
function setupProductInteractions() {
    // Size selector functionality
    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from siblings
            this.parentNode.querySelectorAll('.size-btn').forEach(sibling => {
                sibling.classList.remove('selected');
            });
            // Add active class to clicked button
            this.classList.add('selected');
        });
    });
    
    // Quantity selector functionality
    document.querySelectorAll('.qty-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const quantitySpan = this.parentNode.querySelector('.quantity');
            let quantity = parseInt(quantitySpan.textContent);
            
            if (this.classList.contains('plus')) {
                quantity++;
            } else if (this.classList.contains('minus') && quantity > 1) {
                quantity--;
            }
            
            quantitySpan.textContent = quantity;
            
            // Add bounce animation
            quantitySpan.style.transform = 'scale(1.2)';
            setTimeout(() => {
                quantitySpan.style.transform = 'scale(1)';
            }, 150);
        });
    });
    
    // Product card hover effects
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add to cart buttons - only add listeners to buttons without onclick handlers
    document.querySelectorAll('.add-to-cart:not([onclick])').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Check if this is in a product card (requires modal) or in product showcase (has size/quantity)
            const productCard = this.closest('.product-card');
            const productShowcase = this.closest('.product-showcase, .product-details');
            
            if (productCard && !productShowcase) {
                // Open quick view modal for size/quantity selection
                const productName = productCard.querySelector('h4').textContent;
                const productPrice = productCard.querySelector('.price').textContent;
                const productImage = productCard.querySelector('img').src;
                // Quick view modal removed - redirecting to pre-add-to-cart page
        window.location.href = `pre-add-to-cart.html?name=${encodeURIComponent(productName)}&price=${encodeURIComponent(productPrice)}&image=${encodeURIComponent(productImage)}`;
            } else {
                // Direct add to cart with selected size/quantity
                const selectedSize = productShowcase.querySelector('.size-btn.selected');
                if (!selectedSize) {
                    showNotification('Please select a size');
                    return;
                }
                addToCart(this);
            }
        });
    });
    
    // Buy now buttons - only add listeners to buttons without onclick handlers
    document.querySelectorAll('.buy-now-btn:not([onclick])').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            addToCart(this);
        });
    });
}

// Setup Hero Buttons
function setupHeroButtons() {
    const shopNowBtn = document.querySelector('.hero .btn-primary');
    const viewCollectionsBtn = document.querySelector('.hero .btn-secondary');
    
    if (shopNowBtn) {
        shopNowBtn.addEventListener('click', function(e) {
            e.preventDefault();
            // Redirect to products page to browse all products
        window.location.href = 'products.html';
        });
    }
    
    if (viewCollectionsBtn) {
        viewCollectionsBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const collectionsSection = document.querySelector('#collections');
            if (collectionsSection) {
                collectionsSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
}

// Setup Quick View Functionality
function setupQuickViewFunctionality() {
    // Quick view functionality is now handled by add to cart buttons
    // This function is kept for compatibility but no longer needed
}

// Quick view modal functionality removed - now handled by pre-add-to-cart.html page

// Setup Modal Functionality
// Modal functionality removed - now handled by dedicated pages

// Setup Default Size Selection
function setupDefaultSizeSelection() {
    // Set default size selection for all size groups
    document.querySelectorAll('.size-options').forEach(sizeGroup => {
        const buttons = sizeGroup.querySelectorAll('.size-btn');
        const hasSelected = Array.from(buttons).some(btn => btn.classList.contains('selected'));
        
        if (!hasSelected && buttons.length > 0) {
            // Default to 'M' if available, otherwise first button
            const mediumBtn = Array.from(buttons).find(btn => btn.textContent.trim() === 'M');
            if (mediumBtn) {
                mediumBtn.classList.add('selected');
            } else {
                buttons[0].classList.add('selected');
            }
        }
    });
}

// Add to cart from modal functionality removed - now handled by pre-add-to-cart.html page























// Enhanced Notification System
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

function getNotificationIcon(type) {
    switch(type) {
        case 'success': return 'fa-check-circle';
        case 'error': return 'fa-exclamation-circle';
        case 'warning': return 'fa-exclamation-triangle';
        default: return 'fa-info-circle';
    }
}

function getNotificationColor(type) {
    switch(type) {
        case 'success': return '#28a745';
        case 'error': return '#dc3545';
        case 'warning': return '#ffc107';
        default: return '#17a2b8';
    }
}



// Search functionality removed - all products accessible via Collections link in navigation

// Carousel Functions
let carouselAutoplayInterval;
let isCarouselPaused = false;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    
    currentSlide = index;
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function previousSlide() {
    currentSlide = currentSlide === 0 ? slides.length - 1 : currentSlide - 1;
    showSlide(currentSlide);
}

function startCarouselAutoplay() {
    if (carouselAutoplayInterval) {
        clearInterval(carouselAutoplayInterval);
    }
    carouselAutoplayInterval = setInterval(() => {
        if (!isCarouselPaused) {
            nextSlide();
        }
    }, 5000); // Change slide every 5 seconds
}

function pauseCarousel() {
    isCarouselPaused = true;
}

function resumeCarousel() {
    isCarouselPaused = false;
}

// Add hover pause functionality
if (document.querySelector('.carousel-container')) {
    const carouselContainer = document.querySelector('.carousel-container');
    carouselContainer.addEventListener('mouseenter', pauseCarousel);
    carouselContainer.addEventListener('mouseleave', resumeCarousel);
}

// Touch gesture support for mobile
let touchStartX = 0;
let touchEndX = 0;

function handleTouchStart(e) {
    touchStartX = e.changedTouches[0].screenX;
}

function handleTouchEnd(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipeGesture();
}

function handleSwipeGesture() {
    const swipeThreshold = 50;
    const swipeDistance = touchEndX - touchStartX;
    
    if (Math.abs(swipeDistance) > swipeThreshold) {
        if (swipeDistance > 0) {
            // Swipe right - go to previous slide
            previousSlide();
        } else {
            // Swipe left - go to next slide
            nextSlide();
        }
        // Restart autoplay after manual navigation
        startCarouselAutoplay();
    }
}

// Add touch event listeners to carousel
if (document.querySelector('.carousel-container')) {
    const carouselContainer = document.querySelector('.carousel-container');
    carouselContainer.addEventListener('touchstart', handleTouchStart, { passive: true });
    carouselContainer.addEventListener('touchend', handleTouchEnd, { passive: true });
}

// Make functions globally available
window.nextSlide = nextSlide;
window.previousSlide = previousSlide;

// Intersection Observer for Animations
function setupIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, observerOptions);
    
    // Observe all animated elements
    document.querySelectorAll('.animate-fade-up, .animate-scale-up').forEach(el => {
        observer.observe(el);
    });
}

// Header Scroll Effect
function handleHeaderScroll() {
    const header = document.querySelector('.header');
    
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 30px rgba(255, 105, 180, 0.15)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 2px 20px rgba(255, 105, 180, 0.1)';
    }
}

// Window Resize Handler
function handleWindowResize() {
    // Close mobile menu on resize to desktop
    if (window.innerWidth > 768) {
        if (typeof closeMobileNav === 'function') {
            closeMobileNav();
        }
    }
}

// Start Animations
function startAnimations() {
    // Resume all paused CSS animations
    document.querySelectorAll('.animate-fade-up, .animate-scale-up').forEach(el => {
        el.style.animationPlayState = 'running';
    });
    
    // Initialize intersection observer for animations
    setupIntersectionObserver();
    
    // Add floating animation to sparkles
    createFloatingSparkles();
    
    // Add parallax effect to hero section
    setupParallaxEffect();
    
    // Add glitter particles to product of month section
    createGlitterParticles();
    
    // Add sparkles to collections section
    createCollectionsSparkles();
    
    // Add sparkles to customer care page
    createCustomerCareSparkles();
    
    // Add sparkles to products page
    createProductsSparkles();
    
    // Add sparkles to pre-add-to-cart page
    createPreAddToCartSparkles();
}

// Create Floating Sparkles
function createFloatingSparkles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    // Remove any existing sparkles first
    const existingSparkles = hero.querySelectorAll('.hero-sparkle');
    existingSparkles.forEach(sparkle => sparkle.remove());
    
    // Create new sparkles directly in hero section using your SVG icons
    for (let i = 0; i < 15; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'hero-sparkle';
        
        const size = 16 + Math.random() * 12; // Random size between 16-28px
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = 2 + Math.random() * 3; // 2-5 seconds
        const delay = Math.random() * 2;
        const sparkleIcon = Math.random() > 0.5 ? 'sparkle.svg' : 'sparkle2.svg';
        
        sparkle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}%;
            top: ${y}%;
            background-image: url('images/glitter icon/${sparkleIcon}');
            background-size: contain;
            background-repeat: no-repeat;
            background-position: center;
            opacity: 0;
            z-index: 5;
            pointer-events: none;
            animation: sparkleFloat ${duration}s infinite ease-in-out ${delay}s;
            filter: brightness(0) saturate(100%) invert(17%) sepia(100%) saturate(7488%) hue-rotate(274deg) brightness(95%) contrast(119%);
        `;
        
        hero.appendChild(sparkle);
    }
}

// Setup Parallax Effect
function setupParallaxEffect() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.floating-sparkles');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// Create Glitter Particles
function createGlitterParticles() {
    const container = document.querySelector('.product-of-month');
    if (!container) return;
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = Math.random() > 0.5 ? 'glitter-particle glitter-alt' : 'glitter-particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 2 + 's';
        particle.style.animationDuration = (Math.random() * 2 + 3) + 's';
        particle.style.zIndex = '1';
        container.appendChild(particle);
    }
}

// Create Customer Care Page Sparkles
function createCustomerCareSparkles() {
    const customerCarePage = document.querySelector('.customer-care-page');
    if (!customerCarePage) return;
    
    const customerCareContainer = document.querySelector('.customer-care-container');
    if (!customerCareContainer) return;
    
    customerCareContainer.style.position = 'relative';
    
    // Add sparkles only in blank spaces around containers
    // Position sparkles in margins and empty areas, avoiding container zones
    const blankSpacePositions = [
        // Top margin area (above header)
        { x: 15, y: 8 }, { x: 85, y: 12 }, { x: 50, y: 5 },
        // Left and right margins around header
        { x: 8, y: 25 }, { x: 92, y: 30 },
        // Spaces between header and grid sections
        { x: 25, y: 35 }, { x: 75, y: 38 },
        // Left and right margins around grid sections
        { x: 5, y: 55 }, { x: 95, y: 60 }, { x: 10, y: 75 }, { x: 90, y: 70 },
        // Spaces between grid sections and contact section
        { x: 30, y: 82 }, { x: 70, y: 85 },
        // Bottom margin area
        { x: 20, y: 95 }, { x: 80, y: 92 }, { x: 45, y: 98 }
    ];
    
    // Create sparkles at calculated blank space positions
    blankSpacePositions.forEach((pos, index) => {
        const sparkle = document.createElement('div');
        sparkle.className = Math.random() > 0.5 ? 'sparkle-customer-care sparkle-alt' : 'sparkle-customer-care';
        sparkle.style.left = pos.x + '%';
        sparkle.style.top = pos.y + '%';
        sparkle.style.animationDelay = (Math.random() * 2) + 's';
        sparkle.style.animationDuration = (Math.random() * 2 + 3) + 's';
        customerCareContainer.appendChild(sparkle);
    });
}

// Create Collections Sparkles
function createCollectionsSparkles() {
    const collectionsSection = document.querySelector('.collections');
    if (!collectionsSection) return;
    
    collectionsSection.style.position = 'relative';
    
    // Add background sparkles throughout the entire collections section
    const collectionsContainer = collectionsSection.querySelector('.container') || collectionsSection;
    collectionsContainer.style.position = 'relative';
    
    // Create evenly distributed sparkles using grid-based approach for better coverage
    const gridCols = 6;
    const gridRows = 4;
    const sparklePositions = [];
    
    // Generate grid-based positions with random offset for natural look
    for (let row = 0; row < gridRows; row++) {
        for (let col = 0; col < gridCols; col++) {
            const baseX = (col / (gridCols - 1)) * 100;
            const baseY = (row / (gridRows - 1)) * 100;
            
            // Add random offset within grid cell (±8% for spacing)
            const offsetX = (Math.random() - 0.5) * 16;
            const offsetY = (Math.random() - 0.5) * 16;
            
            const finalX = Math.max(5, Math.min(95, baseX + offsetX));
            const finalY = Math.max(5, Math.min(95, baseY + offsetY));
            
            sparklePositions.push({ x: finalX, y: finalY });
        }
    }
    
    // Create sparkles at calculated positions
    sparklePositions.forEach((pos, index) => {
        const sparkle = document.createElement('div');
        sparkle.className = Math.random() > 0.5 ? 'sparkle-collections sparkle-alt' : 'sparkle-collections';
        sparkle.style.left = pos.x + '%';
        sparkle.style.top = pos.y + '%';
        sparkle.style.animationDelay = (Math.random() * 2) + 's';
        sparkle.style.animationDuration = (Math.random() * 2 + 3) + 's';
        sparkle.style.zIndex = '0';
        collectionsContainer.appendChild(sparkle);
    });
    
    // Add sparkles around collection titles with improved spacing
    const collectionTitles = document.querySelectorAll('.collection-title');
    collectionTitles.forEach(title => {
        title.style.position = 'relative';
        const titlePositions = [
            { x: 15, y: 20 }, { x: 85, y: 25 }, { x: 10, y: 80 }, { x: 90, y: 75 }
        ];
        
        titlePositions.forEach(pos => {
            const sparkle = document.createElement('div');
            sparkle.className = Math.random() > 0.5 ? 'sparkle-collections sparkle-alt' : 'sparkle-collections';
            sparkle.style.left = pos.x + '%';
            sparkle.style.top = pos.y + '%';
            sparkle.style.animationDelay = Math.random() * 2 + 's';
            sparkle.style.animationDuration = (Math.random() * 2 + 3) + 's';
            title.appendChild(sparkle);
        });
    });
    
    // Add sparkles to product cards on hover with better spacing
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            if (!card.querySelector('.sparkle-collections')) {
                const hoverPositions = [
                    { x: 20, y: 15 }, { x: 80, y: 20 }, { x: 15, y: 85 }, { x: 85, y: 80 }
                ];
                
                hoverPositions.forEach(pos => {
                    const sparkle = document.createElement('div');
                    sparkle.className = Math.random() > 0.5 ? 'sparkle-collections sparkle-alt' : 'sparkle-collections';
                    sparkle.style.left = pos.x + '%';
                    sparkle.style.top = pos.y + '%';
                    sparkle.style.animationDelay = Math.random() * 2 + 's';
                    sparkle.style.animationDuration = (Math.random() * 2 + 3) + 's';
                    card.appendChild(sparkle);
                    
                    // Remove sparkle after animation
                    setTimeout(() => {
                        if (sparkle.parentNode) {
                            sparkle.remove();
                        }
                    }, 4000);
                });
            }
        });
    });
}

// Create Products Page Sparkles
function createProductsSparkles() {
    const searchSection = document.querySelector('.search-results-section');
    if (!searchSection) return;
    
    // Add evenly distributed sparkles to search header using grid approach
    const searchHeader = document.querySelector('.search-header');
    if (searchHeader) {
        searchHeader.style.position = 'relative';
        const headerPositions = [
            { x: 20, y: 25 }, { x: 50, y: 15 }, { x: 80, y: 30 }, 
            { x: 15, y: 75 }, { x: 85, y: 70 }
        ];
        
        headerPositions.forEach(pos => {
            const sparkle = document.createElement('div');
            sparkle.className = Math.random() > 0.5 ? 'sparkle-products sparkle-alt' : 'sparkle-products';
            sparkle.style.left = pos.x + '%';
            sparkle.style.top = pos.y + '%';
            sparkle.style.animationDelay = Math.random() * 2 + 's';
            sparkle.style.animationDuration = (Math.random() * 2 + 3) + 's';
            searchHeader.appendChild(sparkle);
        });
    }
    
    // Add background sparkles to the entire search section with grid distribution
    const searchContainer = searchSection.querySelector('.container') || searchSection;
    searchContainer.style.position = 'relative';
    
    // Create grid-based sparkles for better coverage
    const gridCols = 5;
    const gridRows = 3;
    const sparklePositions = [];
    
    // Generate grid-based positions with random offset
    for (let row = 0; row < gridRows; row++) {
        for (let col = 0; col < gridCols; col++) {
            const baseX = (col / (gridCols - 1)) * 100;
            const baseY = (row / (gridRows - 1)) * 100;
            
            // Add random offset within grid cell (±10% for spacing)
            const offsetX = (Math.random() - 0.5) * 20;
            const offsetY = (Math.random() - 0.5) * 20;
            
            const finalX = Math.max(5, Math.min(95, baseX + offsetX));
            const finalY = Math.max(10, Math.min(90, baseY + offsetY));
            
            sparklePositions.push({ x: finalX, y: finalY });
        }
    }
    
    // Create sparkles at calculated positions
    sparklePositions.forEach((pos, index) => {
        const sparkle = document.createElement('div');
        sparkle.className = Math.random() > 0.5 ? 'sparkle-products sparkle-alt' : 'sparkle-products';
        sparkle.style.left = pos.x + '%';
        sparkle.style.top = pos.y + '%';
        sparkle.style.animationDelay = (Math.random() * 2) + 's';
        sparkle.style.animationDuration = (Math.random() * 2 + 3) + 's';
        sparkle.style.zIndex = '0';
        searchContainer.appendChild(sparkle);
    });
    
    // Add sparkles to search results when they appear with improved spacing
    const resultsGrid = document.querySelector('.search-results-grid');
    if (resultsGrid) {
        const observer = new MutationObserver(() => {
            const searchCards = document.querySelectorAll('.search-result-card');
            searchCards.forEach(card => {
                if (!card.querySelector('.sparkle-products')) {
                    card.style.position = 'relative';
                    const cardPositions = [
                        { x: 25, y: 20 }, { x: 75, y: 80 }
                    ];
                    
                    cardPositions.forEach(pos => {
                        const sparkle = document.createElement('div');
                        sparkle.className = Math.random() > 0.5 ? 'sparkle-products sparkle-alt' : 'sparkle-products';
                        sparkle.style.left = pos.x + '%';
                        sparkle.style.top = pos.y + '%';
                        sparkle.style.animationDelay = Math.random() * 2 + 's';
                        sparkle.style.animationDuration = (Math.random() * 2 + 3) + 's';
                        card.appendChild(sparkle);
                    });
                }
            });
        });
        observer.observe(resultsGrid, { childList: true, subtree: true });
    }
}

// Create Pre-Add-to-Cart Page Sparkles
function createPreAddToCartSparkles() {
    const preAddPage = document.querySelector('.pre-add-to-cart-page');
    if (!preAddPage) return;
    
    const preAddContainer = document.querySelector('.pre-add-container');
    if (!preAddContainer) return;
    
    preAddContainer.style.position = 'relative';
    
    // Add white sparkles in background areas around the main container
    // Position sparkles in margins and empty spaces, avoiding content areas
    const backgroundPositions = [
        // Top area around container
        { x: 15, y: 8 }, { x: 85, y: 12 }, { x: 50, y: 5 }, { x: 25, y: 10 },
        // Left and right margins around container
        { x: 8, y: 25 }, { x: 92, y: 30 }, { x: 5, y: 45 }, { x: 95, y: 50 },
        { x: 10, y: 65 }, { x: 90, y: 70 }, { x: 7, y: 85 }, { x: 93, y: 80 },
        // Bottom area around container
        { x: 20, y: 95 }, { x: 80, y: 92 }, { x: 45, y: 98 }, { x: 65, y: 96 }
    ];
    
    // Create sparkles at calculated background positions
    backgroundPositions.forEach((pos, index) => {
        const sparkle = document.createElement('div');
        sparkle.className = Math.random() > 0.5 ? 'sparkle-pre-add-to-cart sparkle-alt' : 'sparkle-pre-add-to-cart';
        sparkle.style.left = pos.x + '%';
        sparkle.style.top = pos.y + '%';
        sparkle.style.animationDelay = (Math.random() * 2) + 's';
        sparkle.style.animationDuration = (Math.random() * 2 + 3) + 's';
        preAddPage.appendChild(sparkle);
    });
    
    // Add subtle sparkles around the product showcase area (outside content)
    const productShowcase = document.querySelector('.product-showcase');
    if (productShowcase) {
        productShowcase.style.position = 'relative';
        const showcasePositions = [
            // Around the showcase but not overlapping content
            { x: 5, y: 15 }, { x: 95, y: 20 }, { x: 10, y: 85 }, { x: 90, y: 80 }
        ];
        
        showcasePositions.forEach(pos => {
            const sparkle = document.createElement('div');
            sparkle.className = Math.random() > 0.5 ? 'sparkle-pre-add-to-cart sparkle-alt' : 'sparkle-pre-add-to-cart';
            sparkle.style.left = pos.x + '%';
            sparkle.style.top = pos.y + '%';
            sparkle.style.animationDelay = Math.random() * 2 + 's';
            sparkle.style.animationDuration = (Math.random() * 2 + 3) + 's';
            productShowcase.appendChild(sparkle);
        });
    }
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);



// Performance optimization: Debounce scroll events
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

// Apply debouncing to scroll events
window.addEventListener('scroll', debounce(handleHeaderScroll, 10));

// Add touch support for mobile devices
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

// Service Worker Registration for PWA features
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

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

// Customer care modal functions removed - now handled by dedicated customer-care.html page

// Update ESC key handler - removed customer care modal handling
document.addEventListener('keydown', function(e) {
    // ESC key closes modals
    if (e.key === 'Escape') {
        const cartModal = document.getElementById('cart-modal');
        if (cartModal && cartModal.style.display === 'block') {
            cartModal.style.display = 'none';
        }
    }
    
    // Arrow keys for carousel navigation
    if (e.key === 'ArrowLeft') {
        const prevSlide = currentSlide === 0 ? slides.length - 1 : currentSlide - 1;
        showSlide(prevSlide);
    } else if (e.key === 'ArrowRight') {
        nextSlide();
    }
});

// Load Footer Component
function loadFooter() {
    fetch('components/footer.html')
        .then(response => response.text())
        .then(html => {
            document.getElementById('footer-placeholder').innerHTML = html;
            // Wait for DOM to be updated before initializing smooth scrolling
            setTimeout(() => {
                if (typeof setupSmoothScrolling === 'function') {
                    setupSmoothScrolling();
                }
            }, 100);
        })
        .catch(error => {
            console.error('Error loading footer:', error);
        });
}

// Load Navigation Component
function loadNavigation() {
    fetch(`components/nav.html?v=${Date.now()}`)
        .then(response => response.text())
        .then(html => {
            document.getElementById('nav-placeholder').innerHTML = html;
            // Wait for DOM to be updated before initializing
            setTimeout(() => {
                if (typeof initializeNavigation === 'function') {
                    initializeNavigation();
                }
                // Initialize cart functionality after navigation is loaded
                if (typeof setupCartFunctionality === 'function') {
                    setupCartFunctionality();
                }
                // Update cart count to reflect current cart state
                if (typeof updateCartCount === 'function') {
                    updateCartCount();
                }
                // Setup smooth scrolling for navigation links
                if (typeof setupSmoothScrolling === 'function') {
                    setupSmoothScrolling();
                }
            }, 100);
        })
        .catch(error => {
            console.error('Error loading navigation:', error);
        });
}

// Load footer and navigation when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadFooter();
    loadNavigation();
});

// Checkout Placeholder Function
function simulateCheckout() {
    const cart = getCart ? getCart() : [];
    const cartTotal = getCartTotal ? getCartTotal() : 0;
    
    // Check if cart is empty
    if (cart.length === 0) {
        if (typeof showNotification === 'function') {
            showNotification('Your cart is empty! Add some items before checkout.', 'warning');
        }
        return;
    }
    
    // Show loading notification
    if (typeof showNotification === 'function') {
        showNotification('Processing your order... ⏳', 'info');
    }
    
    // Simulate checkout process with delay
    setTimeout(() => {
        // Generate mock order number
        const orderNumber = 'SDS' + Date.now().toString().slice(-6);
        
        // Show success message with order details
        const successMessage = `
            ✨ Order Confirmed! ✨<br>
            Order #${orderNumber}<br>
            Total: £${cartTotal.toFixed(2)}<br>
            Items: ${cart.length}<br><br>
            Thank you for shopping with Shimmering Design! 💖
        `;
        
        if (typeof showNotification === 'function') {
            showNotification(successMessage, 'success');
        }
        
        // Clear cart after successful "checkout"
        if (typeof clearCart === 'function') {
            setTimeout(() => {
                clearCart();
                // Close cart modal
                const cartModal = document.getElementById('cart-modal');
                if (cartModal) {
                    cartModal.style.display = 'none';
                }
            }, 2000);
        }
        
    }, 1500); // 1.5 second delay to simulate processing
}

// Setup checkout button event listener
function setupCheckoutFunctionality() {
    const checkoutBtn = document.getElementById('checkout');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', simulateCheckout);
    }
}

// Add checkout setup to DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
    // Setup checkout functionality after a brief delay to ensure cart is initialized
    setTimeout(setupCheckoutFunctionality, 200);
});

console.log('🌟 Shimmering Design Studio website loaded successfully! ✨');