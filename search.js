// Search functionality for the search results page

// Sample product data (in a real application, this would come from a database)
const allProducts = [
    {
        id: 1,
        name: "Cousins Rowing T-shirt - Team Conrad",
        price: 15.99,
        category: "summer",
        image: "images/Cousins Rowing T-shirt.png",
        sizes: ["S", "M", "L", "XL"],
        description: "Perfect for rowing enthusiasts and team supporters."
    },
    {
        id: 2,
        name: "Cousins Rowing T-shirt - Team Jeremiah",
        price: 15.99,
        category: "summer",
        image: "images/Cousins Rowing T-shirt.png",
        sizes: ["S", "M", "L", "XL"],
        description: "Show your team spirit with this comfortable rowing tee."
    },
    {
        id: 3,
        name: "Showgirl Era T-shirt",
        price: 15.99,
        category: "featured",
        image: "images/Showgirl Era T-shirt.png",
        sizes: ["S", "M", "L", "XL"],
        description: "Step into your Showgirl Era with this stunning Taylor Swift inspired design."
    },
    {
        id: 4,
        name: "Enchanted Forest T-shirt",
        price: 15.99,
        category: "fairytale",
        image: "images/Product3.png",
        sizes: ["S", "M", "L", "XL"],
        description: "Step into an enchanted forest with this magical Taylor Swift inspired design."
    },
    {
        id: 5,
        name: "Love Story Carriage T-shirt",
        price: 15.99,
        category: "fairytale",
        image: "images/Product4.png",
        sizes: ["S", "M", "L", "XL"],
        description: "Channel your inner princess with this romantic Love Story inspired design."
    },
    {
        id: 6,
        name: "Speak Now Era T-shirt",
        price: 15.99,
        category: "fairytale",
        image: "images/Product5.png",
        sizes: ["S", "M", "L", "XL"],
        description: "Embrace the magic of Speak Now with this beautiful fairytale design."
    }
];

// Search state
let currentSearchQuery = '';
let currentFilters = {
    category: 'all',
    price: 'all',
    size: 'all'
};
let currentSort = 'relevance';
let currentPage = 1;
const itemsPerPage = 12;
let filteredProducts = [...allProducts];

// Initialize search functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeSearch();
    setupEventListeners();
    
    // Check for URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('q');
    if (searchQuery) {
        document.getElementById('main-search').value = searchQuery;
        performSearch(searchQuery);
    } else {
        // Show all products by default
        performSearch('');
    }
});

function initializeSearch() {
    // Only update cart count, don't reinitialize cart
    // (cart is already initialized by cart.js)
    if (typeof updateCartCount === 'function') {
        updateCartCount();
    }
}

function setupEventListeners() {
    // Search button and input
    const searchButton = document.getElementById('search-button');
    const searchInput = document.getElementById('main-search');
    
    if (searchButton) {
        searchButton.addEventListener('click', handleSearch);
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                handleSearch();
            }
        });
    }
    
    // Filters
    const categoryFilter = document.getElementById('category-filter');
    const priceFilter = document.getElementById('price-filter');
    const sizeFilter = document.getElementById('size-filter');
    const clearFiltersBtn = document.getElementById('clear-filters');
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', handleFilterChange);
    }
    if (priceFilter) {
        priceFilter.addEventListener('change', handleFilterChange);
    }
    if (sizeFilter) {
        sizeFilter.addEventListener('change', handleFilterChange);
    }
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', clearAllFilters);
    }
    
    // Sorting
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', handleSortChange);
    }
    
    // Pagination
    const prevBtn = document.getElementById('prev-page');
    const nextBtn = document.getElementById('next-page');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => changePage(currentPage - 1));
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', () => changePage(currentPage + 1));
    }
}

function handleSearch() {
    const searchInput = document.getElementById('main-search');
    const query = searchInput ? searchInput.value.trim() : '';
    performSearch(query);
}

function performSearch(query) {
    currentSearchQuery = query.toLowerCase();
    currentPage = 1;
    
    // Update search info
    updateSearchInfo();
    
    // Filter and display results
    filterAndDisplayResults();
}

function updateSearchInfo() {
    const searchQueryElement = document.getElementById('search-query');
    if (searchQueryElement) {
        if (currentSearchQuery) {
            searchQueryElement.textContent = `for "${currentSearchQuery}"`;
        } else {
            searchQueryElement.textContent = '';
        }
    }
}

function handleFilterChange() {
    const categoryFilter = document.getElementById('category-filter');
    const priceFilter = document.getElementById('price-filter');
    const sizeFilter = document.getElementById('size-filter');
    
    currentFilters = {
        category: categoryFilter ? categoryFilter.value : 'all',
        price: priceFilter ? priceFilter.value : 'all',
        size: sizeFilter ? sizeFilter.value : 'all'
    };
    
    currentPage = 1;
    filterAndDisplayResults();
}

function handleSortChange() {
    const sortSelect = document.getElementById('sort-select');
    currentSort = sortSelect ? sortSelect.value : 'relevance';
    filterAndDisplayResults();
}

function clearAllFilters() {
    // Reset filters
    currentFilters = {
        category: 'all',
        price: 'all',
        size: 'all'
    };
    
    // Reset form elements
    const categoryFilter = document.getElementById('category-filter');
    const priceFilter = document.getElementById('price-filter');
    const sizeFilter = document.getElementById('size-filter');
    
    if (categoryFilter) categoryFilter.value = 'all';
    if (priceFilter) priceFilter.value = 'all';
    if (sizeFilter) sizeFilter.value = 'all';
    
    currentPage = 1;
    filterAndDisplayResults();
}

function filterAndDisplayResults() {
    // Start with all products
    let results = [...allProducts];
    
    // Apply search query filter
    if (currentSearchQuery) {
        results = results.filter(product => 
            product.name.toLowerCase().includes(currentSearchQuery) ||
            product.description.toLowerCase().includes(currentSearchQuery) ||
            product.category.toLowerCase().includes(currentSearchQuery)
        );
    }
    
    // Apply category filter
    if (currentFilters.category !== 'all') {
        results = results.filter(product => product.category === currentFilters.category);
    }
    
    // Apply price filter
    if (currentFilters.price !== 'all') {
        results = results.filter(product => {
            const price = product.price;
            switch (currentFilters.price) {
                case '0-10': return price >= 0 && price <= 10;
                case '10-20': return price > 10 && price <= 20;
                case '20-30': return price > 20 && price <= 30;
                case '30+': return price > 30;
                default: return true;
            }
        });
    }
    
    // Apply size filter
    if (currentFilters.size !== 'all') {
        results = results.filter(product => product.sizes.includes(currentFilters.size));
    }
    
    // Apply sorting
    results = sortResults(results);
    
    // Store filtered results
    filteredProducts = results;
    
    // Display results
    displayResults();
    updatePagination();
}

function sortResults(results) {
    switch (currentSort) {
        case 'name-asc':
            return results.sort((a, b) => a.name.localeCompare(b.name));
        case 'name-desc':
            return results.sort((a, b) => b.name.localeCompare(a.name));
        case 'price-asc':
            return results.sort((a, b) => a.price - b.price);
        case 'price-desc':
            return results.sort((a, b) => b.price - a.price);
        case 'newest':
            return results.sort((a, b) => b.id - a.id);
        case 'relevance':
        default:
            // For relevance, prioritize exact matches in name, then description
            if (currentSearchQuery) {
                return results.sort((a, b) => {
                    const aNameMatch = a.name.toLowerCase().includes(currentSearchQuery);
                    const bNameMatch = b.name.toLowerCase().includes(currentSearchQuery);
                    if (aNameMatch && !bNameMatch) return -1;
                    if (!aNameMatch && bNameMatch) return 1;
                    return 0;
                });
            }
            return results;
    }
}

function displayResults() {
    const resultsGrid = document.getElementById('results-grid');
    const noResults = document.getElementById('no-results');
    const resultsCount = document.getElementById('results-count');
    
    if (!resultsGrid) return;
    
    // Calculate pagination
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pageResults = filteredProducts.slice(startIndex, endIndex);
    
    // Update results count
    if (resultsCount) {
        const total = filteredProducts.length;
        resultsCount.textContent = `${total} result${total !== 1 ? 's' : ''} found`;
    }
    
    // Show/hide no results message
    if (noResults) {
        noResults.style.display = filteredProducts.length === 0 ? 'block' : 'none';
    }
    
    // Clear and populate results grid
    resultsGrid.innerHTML = '';
    
    if (pageResults.length === 0 && filteredProducts.length > 0) {
        // No results on this page, go to page 1
        currentPage = 1;
        displayResults();
        return;
    }
    
    pageResults.forEach(product => {
        const productCard = createProductCard(product);
        resultsGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'search-result-card';
    
    const categoryNames = {
        'summer': 'Summer Collection',
        'fairytale': 'Taylor Fairytale Collection',
        'featured': 'Featured Product'
    };
    
    card.innerHTML = `
        <div class="search-result-image" onclick="enlargeImage('${product.image}', '${product.name}')">
            <img src="${product.image}" alt="${product.name}">
            <div class="image-overlay">
                <i class="fas fa-search-plus"></i>
                <span>Click to enlarge</span>
            </div>
        </div>
        <div class="search-result-info">
            <div class="product-header">
                <div class="category">${categoryNames[product.category] || product.category}</div>
                <h4>${product.name}</h4>
                <p class="product-description">${product.description}</p>
            </div>
            <div class="product-footer">
                <div class="product-price-sizes">
                    <p class="price">£${product.price.toFixed(2)}</p>
                    <p class="sizes">Sizes: ${product.sizes.join(', ')}</p>
                </div>
                <button class="btn btn-primary add-to-cart-btn" onclick="openPreAddToCartModal(${product.id})">Add to Cart</button>
            </div>
        </div>
    `;
    
    return card;
}

function addToCartFromSearch(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;
    
    // Check if cart functionality exists
    if (typeof cart !== 'undefined') {
        // Check if product already exists in cart
        const existingItem = cart.find(item => 
            item.name === product.name && item.size === 'M' // Default size
        );
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                name: product.name,
                price: product.price,
                size: 'M', // Default size
                quantity: 1,
                image: product.image
            });
        }
        
        // Save cart to localStorage
        if (typeof saveCartToStorage === 'function') {
            saveCartToStorage();
        }
        
        // Update cart count if function exists
        if (typeof updateCartCount === 'function') {
            updateCartCount();
        }
        
        // Show notification if function exists
        if (typeof showNotification === 'function') {
            showNotification('Product added to cart! ✨');
        }
        
        // Show animation
        const button = event.target;
        showAddToCartAnimation(button);
    }
}

// Pre-Add-to-Cart Modal functionality
let currentPreModalProduct = null;
let selectedSize = 'M';
let selectedQuantity = 1;

function openPreAddToCartModal(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;

    // Navigate to standalone Pre-Add-to-Cart page with product details
    const params = new URLSearchParams();
    if (typeof product.id !== 'undefined') params.set('id', String(product.id));
    params.set('name', product.name);
    params.set('price', String(product.price));
    if (product.image) params.set('image', product.image);
    if (product.description) params.set('description', product.description);
    if (Array.isArray(product.sizes) && product.sizes.length) {
        params.set('sizes', product.sizes.join(','));
    }

    window.location.href = `pre-add-to-cart.html?${params.toString()}`;
}

function setupSizeOptions(availableSizes) {
    const sizeOptions = document.getElementById('pre-modal-size-options');
    if (!sizeOptions) return;
    
    sizeOptions.innerHTML = '';
    availableSizes.forEach(size => {
        const sizeBtn = document.createElement('button');
        sizeBtn.className = 'size-btn';
        sizeBtn.setAttribute('data-size', size);
        sizeBtn.textContent = size;
        sizeBtn.onclick = () => selectSize(size);
        
        if (size === selectedSize) {
            sizeBtn.classList.add('selected');
        }
        
        sizeOptions.appendChild(sizeBtn);
    });
}

function selectSize(size) {
    selectedSize = size;
    
    // Update UI
    const sizeButtons = document.querySelectorAll('#pre-modal-size-options .size-btn');
    sizeButtons.forEach(btn => {
        btn.classList.remove('selected');
        if (btn.getAttribute('data-size') === size) {
            btn.classList.add('selected');
        }
    });
}

function updatePreModalQuantity(change) {
    selectedQuantity = Math.max(1, selectedQuantity + change);
    const quantityElement = document.getElementById('pre-modal-quantity');
    if (quantityElement) {
        quantityElement.textContent = selectedQuantity;
    }
}

function confirmAddToCart() {
    if (!currentPreModalProduct) return;
    
    // Check if cart functionality exists
    if (typeof cart !== 'undefined') {
        // Check if product already exists in cart with same size
        const existingItem = cart.find(item => 
            item.name === currentPreModalProduct.name && item.size === selectedSize
        );
        
        if (existingItem) {
            existingItem.quantity += selectedQuantity;
        } else {
            cart.push({
                name: currentPreModalProduct.name,
                price: currentPreModalProduct.price,
                size: selectedSize,
                quantity: selectedQuantity,
                image: currentPreModalProduct.image
            });
        }
        
        // Save cart to localStorage
        if (typeof saveCartToStorage === 'function') {
            saveCartToStorage();
        }
        
        // Update cart count if function exists
        if (typeof updateCartCount === 'function') {
            updateCartCount();
        }
        
        // Show notification if function exists
        if (typeof showNotification === 'function') {
            showNotification(`${currentPreModalProduct.name} (${selectedSize}) added to cart! ✨`);
        }
    }
    
    closePreAddToCartModal();
}

function closePreAddToCartModal() {
    const modal = document.getElementById('pre-add-to-cart-modal');
    if (modal) {
        modal.style.display = 'none';
    }
    currentPreModalProduct = null;
    selectedSize = 'M';
    selectedQuantity = 1;
}

function updatePagination() {
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    const prevBtn = document.getElementById('prev-page');
    const nextBtn = document.getElementById('next-page');
    const pageNumbers = document.getElementById('page-numbers');
    const paginationInfo = document.getElementById('pagination-info');
    const paginationContainer = document.getElementById('pagination-container');
    
    // Hide pagination if only one page or no results
    if (paginationContainer) {
        paginationContainer.style.display = totalPages <= 1 ? 'none' : 'flex';
    }
    
    // Update prev/next buttons
    if (prevBtn) {
        prevBtn.disabled = currentPage <= 1;
    }
    if (nextBtn) {
        nextBtn.disabled = currentPage >= totalPages;
    }
    
    // Update page numbers
    if (pageNumbers) {
        pageNumbers.innerHTML = '';
        
        // Calculate which page numbers to show
        let startPage = Math.max(1, currentPage - 2);
        let endPage = Math.min(totalPages, currentPage + 2);
        
        // Adjust if we're near the beginning or end
        if (endPage - startPage < 4) {
            if (startPage === 1) {
                endPage = Math.min(totalPages, startPage + 4);
            } else {
                startPage = Math.max(1, endPage - 4);
            }
        }
        
        for (let i = startPage; i <= endPage; i++) {
            const pageBtn = document.createElement('button');
            pageBtn.className = `page-number ${i === currentPage ? 'active' : ''}`;
            pageBtn.textContent = i;
            pageBtn.addEventListener('click', () => changePage(i));
            pageNumbers.appendChild(pageBtn);
        }
    }
    
    // Update pagination info
    if (paginationInfo) {
        const startItem = (currentPage - 1) * itemsPerPage + 1;
        const endItem = Math.min(currentPage * itemsPerPage, filteredProducts.length);
        const totalItems = filteredProducts.length;
        
        if (totalItems > 0) {
            paginationInfo.textContent = `Showing ${startItem}-${endItem} of ${totalItems} results`;
        } else {
            paginationInfo.textContent = 'No results to display';
        }
    }
}

function changePage(page) {
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    if (page < 1 || page > totalPages) return;
    
    currentPage = page;
    displayResults();
    updatePagination();
    
    // Scroll to top of results
    const resultsSection = document.querySelector('.search-results-section');
    if (resultsSection) {
        resultsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Image enlargement functionality
function enlargeImage(imageSrc, productName) {
    // Create modal if it doesn't exist
    let imageModal = document.getElementById('image-enlargement-modal');
    if (!imageModal) {
        imageModal = document.createElement('div');
        imageModal.id = 'image-enlargement-modal';
        imageModal.className = 'image-modal';
        imageModal.innerHTML = `
            <div class="image-modal-content">
                <span class="image-modal-close" onclick="closeImageModal()">&times;</span>
                <img id="enlarged-image" src="" alt="">
                <div class="image-modal-caption" id="image-caption"></div>
            </div>
        `;
        document.body.appendChild(imageModal);
    }
    
    // Set image and caption
    document.getElementById('enlarged-image').src = imageSrc;
    document.getElementById('enlarged-image').alt = productName;
    document.getElementById('image-caption').textContent = productName;
    
    // Show modal
    imageModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeImageModal() {
    const imageModal = document.getElementById('image-enlargement-modal');
    if (imageModal) {
        imageModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Close modal when clicking outside the image
document.addEventListener('click', function(event) {
    const imageModal = document.getElementById('image-enlargement-modal');
    if (imageModal && event.target === imageModal) {
        closeImageModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeImageModal();
    }
});

// Global function for clearing filters (called from no-results section)
window.clearAllFilters = clearAllFilters;

// Export functions for use in other files
window.searchFunctions = {
    performSearch,
    addToCartFromSearch,
    clearAllFilters
};