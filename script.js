// Sample product data
const products = [
    {
        id: 1,
        name: "Classic Sneakers",
        price: 89.99,
        category: "men",
        image: "👟",
        description: "Comfortable classic sneakers perfect for everyday wear",
        brand: "Nike",
        tags: ["casual", "comfortable", "everyday"]
    },
    {
        id: 2,
        name: "Running Shoes",
        price: 129.99,
        category: "sports",
        image: "🏃‍♂️",
        description: "High-performance running shoes with advanced cushioning",
        brand: "Adidas",
        tags: ["running", "performance", "athletic"]
    },
    {
        id: 3,
        name: "Elegant Heels",
        price: 159.99,
        category: "women",
        image: "👠",
        description: "Stylish high heels for special occasions",
        brand: "Jimmy Choo",
        tags: ["elegant", "formal", "heels"]
    },
    {
        id: 4,
        name: "Casual Loafers",
        price: 99.99,
        category: "men",
        image: "👞",
        description: "Comfortable leather loafers for business casual",
        brand: "Cole Haan",
        tags: ["business", "leather", "formal"]
    },
    {
        id: 5,
        name: "Athletic Trainers",
        price: 149.99,
        category: "sports",
        image: "⚡",
        description: "Professional athletic trainers for serious athletes",
        brand: "Under Armour",
        tags: ["training", "professional", "athletic"]
    },
    {
        id: 6,
        name: "Fashion Boots",
        price: 199.99,
        category: "women",
        image: "👢",
        description: "Trendy boots that complement any outfit",
        brand: "Steve Madden",
        tags: ["fashion", "trendy", "boots"]
    },
    {
        id: 7,
        name: "Canvas Shoes",
        price: 59.99,
        category: "men",
        image: "👟",
        description: "Lightweight canvas shoes for casual wear",
        brand: "Converse",
        tags: ["canvas", "lightweight", "casual"]
    },
    {
        id: 8,
        name: "Ballet Flats",
        price: 79.99,
        category: "women",
        image: "🩰",
        description: "Comfortable ballet flats for everyday elegance",
        brand: "Tory Burch",
        tags: ["ballet", "comfortable", "elegant"]
    },
    {
        id: 9,
        name: "Hiking Boots",
        price: 179.99,
        category: "sports",
        image: "🥾",
        description: "Durable hiking boots for outdoor adventures",
        brand: "Timberland",
        tags: ["hiking", "outdoor", "durable"]
    },
    {
        id: 10,
        name: "Dress Shoes",
        price: 189.99,
        category: "men",
        image: "👞",
        description: "Premium leather dress shoes for formal occasions",
        brand: "Allen Edmonds",
        tags: ["dress", "formal", "leather"]
    },
    {
        id: 11,
        name: "Sandals",
        price: 49.99,
        category: "women",
        image: "👡",
        description: "Comfortable summer sandals with arch support",
        brand: "Birkenstock",
        tags: ["summer", "comfortable", "sandals"]
    },
    {
        id: 12,
        name: "Basketball Shoes",
        price: 169.99,
        category: "sports",
        image: "🏀",
        description: "High-top basketball shoes with superior grip",
        brand: "Jordan",
        tags: ["basketball", "high-top", "grip"]
    }
];

let cart = [];
let currentFilter = 'all';
let searchQuery = '';
let filteredProducts = products;
let maxPrice = 300;
let sortBy = 'name';

// DOM elements
const productsGrid = document.getElementById('products-grid');
const cartModal = document.getElementById('cart-modal');
const productModal = document.getElementById('product-modal');
const cartBtn = document.getElementById('cart-btn');
const cartCount = document.querySelector('.cart-count');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');
const searchSuggestions = document.getElementById('search-suggestions');
const priceRange = document.getElementById('price-range');
const priceValue = document.getElementById('price-value');
const sortSelect = document.getElementById('sort-select');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    updateProductDisplay();
    setupEventListeners();
});

// Search suggestions
function showSearchSuggestions(query) {
    if (!query.trim()) {
        searchSuggestions.style.display = 'none';
        return;
    }
    
    const suggestions = [];
    const queryLower = query.toLowerCase();
    
    // Get unique suggestions from products
    products.forEach(product => {
        if (product.name.toLowerCase().includes(queryLower)) {
            suggestions.push({ text: product.name, type: 'product', icon: 'fas fa-shoe-prints' });
        }
        if (product.brand.toLowerCase().includes(queryLower)) {
            suggestions.push({ text: product.brand, type: 'brand', icon: 'fas fa-tag' });
        }
        product.tags.forEach(tag => {
            if (tag.toLowerCase().includes(queryLower)) {
                suggestions.push({ text: tag, type: 'tag', icon: 'fas fa-hashtag' });
            }
        });
    });
    
    // Remove duplicates and limit to 5
    const uniqueSuggestions = suggestions.filter((item, index, self) => 
        index === self.findIndex(t => t.text === item.text)
    ).slice(0, 5);
    
    if (uniqueSuggestions.length > 0) {
        searchSuggestions.innerHTML = uniqueSuggestions.map(suggestion => 
            `<div class="suggestion-item" onclick="selectSuggestion('${suggestion.text}')">
                <i class="${suggestion.icon} suggestion-icon"></i>
                <span>${suggestion.text}</span>
            </div>`
        ).join('');
        searchSuggestions.style.display = 'block';
    } else {
        searchSuggestions.style.display = 'none';
    }
}

// Select suggestion
function selectSuggestion(text) {
    searchInput.value = text;
    searchProducts(text);
    searchSuggestions.style.display = 'none';
}

// Search functionality
function searchProducts(query) {
    searchQuery = query.toLowerCase();
    updateProductDisplay();
    if (query.trim()) {
        showSearchSuggestions('');
    }
}

// Filter and search products
function updateProductDisplay() {
    let productsToShow = products;
    
    // Apply category filter
    if (currentFilter !== 'all') {
        productsToShow = productsToShow.filter(product => product.category === currentFilter);
    }
    
    // Apply search filter
    if (searchQuery) {
        productsToShow = productsToShow.filter(product => 
            product.name.toLowerCase().includes(searchQuery) ||
            product.description.toLowerCase().includes(searchQuery) ||
            product.brand.toLowerCase().includes(searchQuery) ||
            product.tags.some(tag => tag.toLowerCase().includes(searchQuery))
        );
    }
    
    // Apply price filter
    productsToShow = productsToShow.filter(product => product.price <= maxPrice);
    
    // Apply sorting
    productsToShow.sort((a, b) => {
        switch(sortBy) {
            case 'price-low':
                return a.price - b.price;
            case 'price-high':
                return b.price - a.price;
            case 'brand':
                return a.brand.localeCompare(b.brand);
            case 'name':
            default:
                return a.name.localeCompare(b.name);
        }
    });
    
    filteredProducts = productsToShow;
    displayProducts(productsToShow);
    updateSearchResults();
}

// Update price filter
function updatePriceFilter(value) {
    maxPrice = parseInt(value);
    priceValue.textContent = `$0 - $${maxPrice}`;
    updateProductDisplay();
}

// Update sort filter
function updateSortFilter(value) {
    sortBy = value;
    updateProductDisplay();
}

// Update search results text
function updateSearchResults() {
    const totalProducts = products.length;
    const filteredCount = filteredProducts.length;
    
    if (searchQuery && currentFilter !== 'all') {
        searchResults.textContent = `Found ${filteredCount} results for "${searchQuery}" in ${currentFilter}'s shoes`;
    } else if (searchQuery) {
        searchResults.textContent = `Found ${filteredCount} results for "${searchQuery}"`;
    } else if (currentFilter !== 'all') {
        searchResults.textContent = `Showing ${filteredCount} ${currentFilter}'s shoes`;
    } else {
        searchResults.textContent = `Showing all ${totalProducts} products`;
    }
}

// Display products
function displayProducts(productsToShow) {
    productsGrid.innerHTML = '';
    
    if (productsToShow.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No products found</h3>
                <p>Try adjusting your search or filter criteria</p>
            </div>
        `;
        return;
    }
    
    productsToShow.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="brand">${product.brand}</p>
                <p>${product.description}</p>
                <div class="product-price">$${product.price}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
        
        productCard.addEventListener('click', (e) => {
            if (!e.target.classList.contains('add-to-cart')) {
                showProductDetails(product);
            }
        });
        
        productsGrid.appendChild(productCard);
    });
}

// Filter products
function filterProducts(category) {
    currentFilter = category;
    updateProductDisplay();
    
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-filter="${category}"]`).classList.add('active');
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
    showNotification('Product added to cart!');
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    displayCartItems();
}

// Update cart quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
            displayCartItems();
        }
    }
}

// Update cart UI
function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = subtotal; // Free shipping
    
    // Update cart count badge visibility
    if (totalItems > 0) {
        cartCount.style.display = 'flex';
    } else {
        cartCount.style.display = 'none';
    }
    
    // Update totals in cart
    const subtotalElement = document.getElementById('cart-subtotal');
    if (subtotalElement) {
        subtotalElement.textContent = subtotal.toFixed(2);
    }
    
    const totalElement = document.getElementById('cart-total');
    if (totalElement) {
        totalElement.textContent = total.toFixed(2);
    }
}

// Display cart items
function displayCartItems() {
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Add some amazing shoes to get started!</p>
                <button class="cta-btn" onclick="closeModal('cart-modal'); document.getElementById('products').scrollIntoView({behavior: 'smooth'});">Start Shopping</button>
            </div>
        `;
        return;
    }
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">${item.image}</div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-brand">${item.brand}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            </div>
            <div class="cart-item-controls">
                <button class="quantity-btn minus" onclick="updateQuantity(${item.id}, -1)">
                    <i class="fas fa-minus"></i>
                </button>
                <div class="quantity-display">${item.quantity}</div>
                <button class="quantity-btn plus" onclick="updateQuantity(${item.id}, 1)">
                    <i class="fas fa-plus"></i>
                </button>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
}

// Show product details
function showProductDetails(product) {
    const productDetails = document.getElementById('product-details');
    productDetails.innerHTML = `
        <div style="text-align: center;">
            <div style="font-size: 5rem; margin-bottom: 1rem;">${product.image}</div>
            <h2>${product.name}</h2>
            <p style="color: #667eea; font-weight: 600; margin: 0.5rem 0;">${product.brand}</p>
            <p style="margin: 1rem 0; color: #666;">${product.description}</p>
            <div style="margin: 1rem 0;">
                ${product.tags.map(tag => `<span style="background: #f0f4ff; color: #667eea; padding: 4px 12px; border-radius: 20px; font-size: 0.8rem; margin: 2px;">${tag}</span>`).join('')}
            </div>
            <div style="font-size: 1.8rem; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin: 1.5rem 0; font-weight: 700;">$${product.price}</div>
            <button onclick="addToCart(${product.id}); closeModal('product-modal')" class="add-to-cart" style="padding: 16px 40px; font-size: 1.1rem; margin-top: 1rem;">
                Add to Cart
            </button>
        </div>
    `;
    productModal.style.display = 'block';
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    const bgColor = type === 'success' ? 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 1rem 2rem;
        border-radius: 12px;
        z-index: 3000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 500;
        max-width: 300px;
    `;
    
    const icon = type === 'success' ? '✓' : 'ℹ';
    notification.innerHTML = `<span style="font-size: 1.2rem;">${icon}</span> ${message}`;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Close modal
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Mobile menu functionality
function toggleMobileMenu() {
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    mobileToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
}

// Close mobile menu when clicking on a link
function closeMobileMenu() {
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    mobileToggle.classList.remove('active');
    navMenu.classList.remove('active');
}

// Setup event listeners
function setupEventListeners() {
    // Mobile menu toggle
    document.getElementById('mobile-menu-toggle').addEventListener('click', toggleMobileMenu);
    
    // Search functionality with suggestions
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value;
        if (query.length > 0) {
            showSearchSuggestions(query);
        } else {
            searchSuggestions.style.display = 'none';
        }
        searchProducts(query);
    });
    
    // Search on Enter key
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchProducts(e.target.value);
            searchSuggestions.style.display = 'none';
        }
    });
    
    // Search icon click
    document.querySelector('.search-icon').addEventListener('click', () => {
        searchProducts(searchInput.value);
        searchSuggestions.style.display = 'none';
    });
    
    // Hide suggestions when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container')) {
            searchSuggestions.style.display = 'none';
        }
    });
    
    // Price range filter
    priceRange.addEventListener('input', (e) => {
        updatePriceFilter(e.target.value);
    });
    
    // Sort filter
    sortSelect.addEventListener('change', (e) => {
        updateSortFilter(e.target.value);
    });
    
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            filterProducts(btn.dataset.filter);
        });
    });
    
    // Cart button
    cartBtn.addEventListener('click', () => {
        displayCartItems();
        cartModal.style.display = 'block';
    });
    
    // Close modals
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', (e) => {
            e.target.closest('.modal').style.display = 'none';
        });
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });
    
    // CTA button
    document.querySelector('.cta-btn').addEventListener('click', () => {
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    });
    
    // Checkout button
    document.querySelector('.checkout-btn').addEventListener('click', () => {
        if (cart.length === 0) {
            showNotification('Your cart is empty!', 'info');
            return;
        }
        
        // Simulate checkout process
        const checkoutBtn = document.querySelector('.checkout-btn');
        const originalText = checkoutBtn.textContent;
        
        checkoutBtn.textContent = 'Processing...';
        checkoutBtn.disabled = true;
        
        setTimeout(() => {
            showNotification('Order placed successfully! Thank you for shopping with us.', 'success');
            cart = [];
            updateCartUI();
            closeModal('cart-modal');
            
            checkoutBtn.textContent = originalText;
            checkoutBtn.disabled = false;
        }, 2000);
    });
    
    // Smooth scrolling for navigation
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
                closeMobileMenu(); // Close mobile menu after navigation
            }
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        const mobileToggle = document.getElementById('mobile-menu-toggle');
        const navMenu = document.getElementById('nav-menu');
        
        if (!mobileToggle.contains(e.target) && !navMenu.contains(e.target)) {
            closeMobileMenu();
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            closeMobileMenu();
        }
    });
    
    // Prevent zoom on double tap for iOS
    let lastTouchEnd = 0;
    document.addEventListener('touchend', (e) => {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
            e.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
}

// Add CSS for brand styling and responsive improvements
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    .brand {
        color: #667eea !important;
        font-weight: 600 !important;
        font-size: 0.85rem !important;
        margin-bottom: 0.5rem !important;
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }
    
    /* Responsive image loading */
    @media (max-width: 768px) {
        .product-image {
            background-size: contain;
            background-repeat: no-repeat;
            background-position: center;
        }
    }
    
    /* Improve touch interactions */
    @media (hover: none) {
        .product-card {
            transition: none;
        }
        
        .product-card:active {
            transform: scale(0.98);
        }
    }
`;
document.head.appendChild(style);