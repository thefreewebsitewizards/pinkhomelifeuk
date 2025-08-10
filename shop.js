// Product data
const products = [
    {
        id: 1,
        name: "Debut Album Box",
        description: "Country/green and gold tones",
        price: 15.99,
        image: "album-debut",
        icon: "fas fa-guitar",
        details: "Includes: Country-themed stickers, gold bracelet, green scrunchie, mini guitar charm, and handwritten lyrics card."
    },
    {
        id: 2,
        name: "Fearless Album Box",
        description: "Golden yellow and warm tones",
        price: 15.99,
        image: "album-fearless",
        icon: "fas fa-crown",
        details: "Includes: Golden crown pin, yellow friendship bracelet, sunflower stickers, mini photo album, and inspirational quote card."
    },
    {
        id: 3,
        name: "Speak Now Album Box",
        description: "Purple and enchanted themes",
        price: 15.99,
        image: "album-speaknow",
        icon: "fas fa-hat-wizard",
        details: "Includes: Purple wizard hat charm, enchanted wand pen, sparkly stickers, mini spell book, and magical quote card."
    },
    {
        id: 4,
        name: "Red Album Box",
        description: "Bold red and autumn colors",
        price: 15.99,
        image: "album-red",
        icon: "fas fa-fire",
        details: "Includes: Red scarf keychain, autumn leaf stickers, heart-shaped sunglasses, mini polaroid, and love letter card."
    },
    {
        id: 5,
        name: "1989 Album Box",
        description: "Polaroid/retro blue and white",
        price: 15.99,
        image: "album-1989",
        icon: "fas fa-camera",
        details: "Includes: Vintage camera charm, polaroid frames, retro stickers, blue scrunchie, and 80s quote card."
    },
    {
        id: 6,
        name: "Reputation Album Box",
        description: "Black and dark themes with snakes",
        price: 15.99,
        image: "album-reputation",
        icon: "fas fa-mask",
        details: "Includes: Snake ring, black nail polish, dark stickers, mini mirror, and empowerment quote card."
    },
    {
        id: 7,
        name: "Lover Album Box",
        description: "Pastel rainbow and heart motifs",
        price: 15.99,
        image: "album-lover",
        icon: "fas fa-heart",
        details: "Includes: Rainbow heart pin, pastel hair clips, butterfly stickers, mini diary, and love poem card."
    },
    {
        id: 8,
        name: "Folklore Album Box",
        description: "Forest green and cottagecore aesthetic",
        price: 15.99,
        image: "album-folklore",
        icon: "fas fa-tree",
        details: "Includes: Wooden tree charm, forest green cardigan pin, nature stickers, mini journal, and folklore story card."
    },
    {
        id: 9,
        name: "Evermore Album Box",
        description: "Earthy brown and cozy themes",
        price: 15.99,
        image: "album-evermore",
        icon: "fas fa-book",
        details: "Includes: Leather-bound mini book, autumn leaf bookmark, cozy stickers, tea bag, and poetry card."
    },
    {
        id: 10,
        name: "Midnights Album Box",
        description: "Navy blue and starry night themes",
        price: 15.99,
        image: "album-midnights",
        icon: "fas fa-moon",
        details: "Includes: Moon phase necklace, star stickers, navy blue sleep mask, mini constellation map, and midnight quote card."
    },
    {
        id: 11,
        name: "Tortured Poets Album Box",
        description: "Literary and poetic themes",
        price: 15.99,
        image: "album-torturedpoets",
        icon: "fas fa-feather",
        details: "Includes: Vintage quill pen, poetry notebook, literary stickers, wax seal, and handwritten poem card."
    }
];

// Shopping cart
let cart = [];

// DOM elements
const productsGrid = document.getElementById('products-grid');
const cartModal = document.getElementById('cart-modal');
const checkoutModal = document.getElementById('checkout-modal');
const cartToggle = document.getElementById('cart-toggle');
const closeCart = document.getElementById('close-cart');
const closeCheckout = document.getElementById('close-checkout');
const cartCount = document.getElementById('cart-count');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');

// Initialize the shop
function initShop() {
    renderProducts();
    updateCartUI();
    setupEventListeners();
}

// Render products
function renderProducts() {
    productsGrid.innerHTML = products.map(product => `
        <div class="card-hover bg-white rounded-xl shadow-lg overflow-hidden flex flex-col h-full">
            <div class="h-48 ${product.image} flex items-center justify-center">
                <i class="${product.icon} text-white text-6xl"></i>
            </div>
            <div class="p-6 flex flex-col flex-grow">
                <h3 class="text-xl font-bold mb-2">${product.name}</h3>
                <p class="text-gray-600 mb-2">${product.description}</p>
                <p class="text-sm text-gray-500 mb-4 flex-grow">${product.details}</p>
                <p class="text-pink-600 font-bold text-lg mb-4">£${product.price.toFixed(2)}</p>
                <button onclick="addToCart(${product.id})" class="btn-shimmer w-full text-white font-bold py-2 px-4 rounded-full transition-all duration-300 mt-auto">
                    <i class="fas fa-cart-plus mr-2"></i>Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartUI();
    showCartBadgeAnimation();
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    renderCartItems();
}

// Update quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
            renderCartItems();
        }
    }
}

// Update cart UI
function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartCount.textContent = totalItems;
    const cartCountMobile = document.getElementById('cart-count-mobile');
    if (cartCountMobile) {
        cartCountMobile.textContent = totalItems;
    }
    cartTotal.textContent = totalPrice.toFixed(2);
}

// Show cart badge animation
function showCartBadgeAnimation() {
    cartToggle.classList.add('cart-badge');
    setTimeout(() => {
        cartToggle.classList.remove('cart-badge');
    }, 500);
}

// Render cart items
function renderCartItems() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="text-gray-500 text-center py-8">Your cart is empty</p>';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="flex items-center justify-between p-4 border rounded-lg">
            <div class="flex items-center space-x-4">
                <div class="w-16 h-16 ${item.image} rounded-lg flex items-center justify-center">
                    <i class="${item.icon} text-white text-2xl"></i>
                </div>
                <div>
                    <h4 class="font-bold">${item.name}</h4>
                    <p class="text-gray-600">£${item.price.toFixed(2)} each</p>
                </div>
            </div>
            <div class="flex items-center space-x-3">
                <button onclick="updateQuantity(${item.id}, -1)" class="bg-gray-200 hover:bg-gray-300 w-8 h-8 rounded-full flex items-center justify-center">
                    <i class="fas fa-minus text-sm"></i>
                </button>
                <span class="font-bold">${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, 1)" class="bg-gray-200 hover:bg-gray-300 w-8 h-8 rounded-full flex items-center justify-center">
                    <i class="fas fa-plus text-sm"></i>
                </button>
                <button onclick="removeFromCart(${item.id})" class="text-red-500 hover:text-red-700 ml-4">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// Setup event listeners
function setupEventListeners() {
    cartToggle.addEventListener('click', () => {
        cartModal.classList.remove('hidden');
        renderCartItems();
    });
    
    closeCart.addEventListener('click', () => {
        cartModal.classList.add('hidden');
    });
    
    closeCheckout.addEventListener('click', () => {
        checkoutModal.classList.add('hidden');
        cartModal.classList.add('hidden');
    });
    
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        
        // Simulate checkout process
        cartModal.classList.add('hidden');
        checkoutModal.classList.remove('hidden');
        
        // Clear cart after successful checkout
        setTimeout(() => {
            cart = [];
            updateCartUI();
        }, 1000);
    });
    
    // Close modals when clicking outside
    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.classList.add('hidden');
        }
    });
    
    checkoutModal.addEventListener('click', (e) => {
        if (e.target === checkoutModal) {
            checkoutModal.classList.add('hidden');
        }
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initShop);