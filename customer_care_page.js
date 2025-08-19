// customer_care_page.js
// Page-specific JS for Customer Care page: loads nav and footer components and sets up FAQ toggles.

(function() {
  'use strict';

  // Components are loaded by script.js automatically on DOMContentLoaded
  // We just need to wait for them to be ready and then initialize page-specific functionality
  document.addEventListener('DOMContentLoaded', function() {
    // Wait for navigation to be loaded and initialized
    setTimeout(() => {
      initializeCustomerCarePage();
    }, 200);
  });

  function initializeCustomerCarePage() {
    try {
      // Verify navigation is loaded
      const navPlaceholder = document.getElementById('nav-placeholder');
      if (!navPlaceholder || !navPlaceholder.innerHTML.trim()) {
        console.warn('Navigation not loaded yet, retrying...');
        setTimeout(initializeCustomerCarePage, 100);
        return;
      }
      
      // Initialize FAQ accordion behavior
      setupFAQAccordion();
      
      console.log('Customer Care page initialized successfully');
    } catch (e) {
      console.error('Error initializing Customer Care page:', e);
    }
  }

  function setupFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
      const btn = item.querySelector('.faq-question');
      const answer = item.querySelector('.faq-answer');
      if (!btn || !answer) return;

      btn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        // Close any other open faq
        document.querySelectorAll('.faq-item.active').forEach(openItem => {
          if (openItem !== item) {
            openItem.classList.remove('active');
          }
        });
        // Toggle current
        item.classList.toggle('active', !isActive);
      });
    });
  }
})();