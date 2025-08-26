// E-commerce Shopping Cart Application
// CartConquer - Premium Shopping Experience

class CartConquer {
    constructor() {
        this.cart = [];
        this.products = [];
        this.wishlist = new Set();
        this.currentPage = 1;
        this.productsPerPage = 6;
        this.isLoading = false;
        this.user = null; // {name, email}
        this.orders = []; // simple client-side order history
        
        this.init();
    }

    init() {
        this.loadProducts();
        this.setupEventListeners();
        this.updateCartBadge();
        this.loadStateFromStorage();
        this.refreshAccountUI();
        this.renderWishlist();
        this.renderOrders();
    }

    // Product Data with Indian Currency (₹)
    loadProducts() {
        this.products = [
            { id: "1", name: "Premium Wireless Headphones", price: 24999, originalPrice: 32999, image: "assets/product-headphones.jpg", rating: 4.8, reviews: 324, isOnSale: true, stockStatus: "in-stock", category: "Electronics", description: "High-quality wireless headphones with noise cancellation and premium sound quality." },
            { id: "2", name: "Luxury Minimalist Watch", price: 74999, image: "assets/product-watch.jpg", rating: 4.9, reviews: 156, isOnSale: false, stockStatus: "in-stock", category: "Accessories", description: "Elegant minimalist watch with premium materials and precision engineering." },
            { id: "3", name: "Designer Aviator Sunglasses", price: 16499, originalPrice: 20999, image: "assets/product-sunglasses.jpg", rating: 4.7, reviews: 89, isOnSale: true, stockStatus: "low-stock", category: "Accessories", description: "Stylish aviator sunglasses with UV protection and premium frame materials." },
            { id: "4", name: "Premium Wireless Headphones Pro", price: 32999, image: "assets/product-headphones.jpg", rating: 4.9, reviews: 567, isOnSale: false, stockStatus: "in-stock", category: "Electronics", description: "Professional-grade wireless headphones with advanced audio processing." },
            { id: "5", name: "Smart Fitness Watch", price: 41999, originalPrice: 49999, image: "assets/product-watch.jpg", rating: 4.6, reviews: 234, isOnSale: true, stockStatus: "in-stock", category: "Electronics", description: "Advanced fitness tracking watch with health monitoring and GPS capabilities." },
            { id: "6", name: "Classic Round Sunglasses", price: 12499, image: "assets/product-sunglasses.jpg", rating: 4.5, reviews: 112, isOnSale: false, stockStatus: "out-of-stock", category: "Accessories", description: "Timeless round sunglasses with classic design and premium lenses." },
            { id: "7", name: "Wireless Earbuds", price: 18999, originalPrice: 22999, image: "assets/product-headphones.jpg", rating: 4.7, reviews: 445, isOnSale: true, stockStatus: "in-stock", category: "Electronics", description: "True wireless earbuds with premium sound quality and long battery life." },
            { id: "8", name: "Smart Home Hub", price: 54999, image: "assets/product-watch.jpg", rating: 4.8, reviews: 178, isOnSale: false, stockStatus: "in-stock", category: "Electronics", description: "Central hub for controlling all your smart home devices with voice commands." }
        ];

        this.renderProducts();
        this.renderDeals();
    }

    // Setup Event Listeners
    setupEventListeners() {
        // Header Actions
        const searchBtn = document.getElementById('searchBtn');
        const searchClose = document.getElementById('searchClose');
        const searchModal = document.getElementById('searchModal');
        const searchInput = document.querySelector('.search-input');
        const cartBtn = document.getElementById('cartBtn');
        const cartClose = document.getElementById('cartClose');
        const menuToggle = document.getElementById('menuToggle');
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        const nav = document.getElementById('nav');
        const userBtn = document.getElementById('userBtn');
        const profileDropdown = document.getElementById('profileDropdown');
        const signInModal = document.getElementById('signInModal');
        const signInClose = document.getElementById('signInClose');
        const signInForm = document.getElementById('signInForm');
        const signInLink = document.getElementById('signInLink');
        const signOutLink = document.getElementById('signOutLink');

        if (searchBtn) searchBtn.addEventListener('click', () => this.toggleSearchModal(true));
        if (searchClose) searchClose.addEventListener('click', () => this.toggleSearchModal(false));
        if (searchModal) searchModal.addEventListener('click', (e) => { if (e.target === searchModal) this.toggleSearchModal(false); });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') this.toggleSearchModal(false); });

        if (cartBtn) cartBtn.addEventListener('click', () => this.toggleCartSidebar());
        if (cartClose) cartClose.addEventListener('click', () => this.toggleCartSidebar());
        if (menuToggle) menuToggle.addEventListener('click', () => this.toggleMobileMenu());
        if (loadMoreBtn) loadMoreBtn.addEventListener('click', () => this.loadMoreProducts());

        // Profile dropdown
        if (userBtn) {
            userBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const isOpen = profileDropdown.style.display === 'block';
                profileDropdown.style.display = isOpen ? 'none' : 'block';
                userBtn.setAttribute('aria-expanded', (!isOpen).toString());
            });
            document.addEventListener('click', (e) => {
                if (!e.target.closest('.profile-wrapper')) {
                    profileDropdown.style.display = 'none';
                    userBtn.setAttribute('aria-expanded', 'false');
                }
            });
        }

        // Profile dropdown actions
        if (profileDropdown) {
            profileDropdown.addEventListener('click', (e) => {
                const link = e.target.closest('.profile-link');
                if (!link) return;
                e.preventDefault();
                const action = link.getAttribute('data-action');
                switch (action) {
                    case 'open-profile':
                        this.scrollToSection('#profile');
                        break;
                    case 'open-orders':
                        this.scrollToSection('#orders');
                        break;
                    case 'open-wishlist':
                        this.scrollToSection('#wishlist');
                        break;
                    case 'sign-in':
                        this.toggleSignInModal(true);
                        break;
                    case 'sign-out':
                        this.signOut();
                        break;
                }
            });
        }

        if (signInClose) signInClose.addEventListener('click', () => this.toggleSignInModal(false));
        if (signInModal) signInModal.addEventListener('click', (e) => { if (e.target === signInModal) this.toggleSignInModal(false); });
        if (signInForm) signInForm.addEventListener('submit', (e) => this.handleSignIn(e));

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.toggleSignInModal(false);
        });

        // Search functionality
        if (searchInput) {
            searchInput.addEventListener('input', (e) => this.handleSearch(e.target.value));
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.performSearch(e.target.value);
            });
        }

        // Newsletter subscription
        const newsletterForm = document.querySelector('.newsletter-form');
        if (newsletterForm) newsletterForm.addEventListener('submit', (e) => this.handleNewsletterSubscription(e));

        // Close modals when clicking outside cart
        document.addEventListener('click', (e) => this.handleOutsideClick(e));

        // Smooth scroll for nav links and close mobile menu after click
        document.querySelectorAll('a.nav-link, .footer-nav a').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href') || '';
                if (href.startsWith('#')) {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        // Close mobile nav if open
                        if (nav && nav.classList.contains('active')) nav.classList.remove('active');
                    }
                }
            });
        });
    }

    // Toggle Search Modal
    toggleSearchModal(forceState = null) {
        const searchModal = document.getElementById('searchModal');
        if (!searchModal) return;
        const willOpen = forceState === null ? !searchModal.classList.contains('active') : forceState;
        searchModal.classList.toggle('active', willOpen);
        if (willOpen) {
            const input = document.querySelector('.search-input');
            if (input) input.focus();
        }
    }

    // Toggle Cart Sidebar
    toggleCartSidebar() {
        const cartSidebar = document.getElementById('cartSidebar');
        if (cartSidebar) cartSidebar.classList.toggle('active');
    }

    // Toggle Mobile Menu
    toggleMobileMenu() {
        const nav = document.getElementById('nav');
        if (nav) nav.classList.toggle('active');
    }

    // Handle Search
    handleSearch(query) {
        if (query.length >= 2) this.performSearch(query);
        else if (query.length === 0) this.renderProducts();
    }

    performSearch(query) {
        const filteredProducts = this.products.filter(product => 
            product.name.toLowerCase().includes(query.toLowerCase()) ||
            product.category.toLowerCase().includes(query.toLowerCase()) ||
            product.description.toLowerCase().includes(query.toLowerCase())
        );
        this.renderProducts(filteredProducts);
        this.showToast(`Found ${filteredProducts.length} products for "${query}"`, 'success');
    }

    // Render Products
    renderProducts(productsToRender = null) {
        const productsGrid = document.getElementById('productsGrid');
        const products = productsToRender || this.products.slice(0, this.currentPage * this.productsPerPage);
        if (productsGrid) productsGrid.innerHTML = products.map(product => this.createProductCard(product)).join('');
        
        // Update load more button visibility
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        if (loadMoreBtn) {
            if (productsToRender || this.currentPage * this.productsPerPage >= this.products.length) loadMoreBtn.style.display = 'none';
            else loadMoreBtn.style.display = 'inline-flex';
        }
    }

    // Render Deals (on-sale products)
    renderDeals() {
        const dealsGrid = document.getElementById('dealsGrid');
        if (!dealsGrid) return;
        const deals = this.products.filter(p => p.isOnSale);
        dealsGrid.innerHTML = deals.map(product => this.createProductCard(product)).join('');
    }

    // Create Product Card HTML
    createProductCard(product) {
        const isWishlisted = this.wishlist.has(product.id);
        const discountPercentage = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

        return `
            <div class="product-card" data-product-id="${product.id}">
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.name}" class="product-image">
                    ${product.isOnSale ? `<div class="product-badges"><div class="product-badge">Sale</div></div>` : ''}
                    <button class="product-wishlist ${isWishlisted ? 'active' : ''}" onclick="app.toggleWishlist('${product.id}')">
                        <i class="fas fa-heart"></i>
                    </button>
                    <div class="product-quick-add">
                        <button class="quick-add-btn" onclick="app.addToCart('${product.id}')">
                            <i class="fas fa-shopping-cart"></i>
                            Add to Cart
                        </button>
                    </div>
                </div>
                <div class="product-content">
                    <div class="product-stock">${this.getStockBadge(product.stockStatus)}</div>
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-rating">
                        <div class="stars">${this.generateStars(product.rating)}</div>
                        <span class="review-count">(${product.reviews})</span>
                    </div>
                    <div class="product-price">
                        <span class="current-price">₹${this.formatPrice(product.price)}</span>
                        ${product.originalPrice ? `<span class="original-price">₹${this.formatPrice(product.originalPrice)}</span>` : ''}
                        ${discountPercentage > 0 ? `<span class="discount-badge">${discountPercentage}% OFF</span>` : ''}
                    </div>
                </div>
            </div>
        `;
    }

    // Generate Star Rating HTML
    generateStars(rating) {
        let stars = '';
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        for (let i = 0; i < 5; i++) {
            if (i < fullStars) stars += '<i class="fas fa-star star filled"></i>';
            else if (i === fullStars && hasHalfStar) stars += '<i class="fas fa-star-half-alt star filled"></i>';
            else stars += '<i class="far fa-star star empty"></i>';
        }
        return stars;
    }

    // Get Stock Badge HTML
    getStockBadge(stockStatus) {
        switch (stockStatus) {
            case "low-stock": return '<span class="stock-badge outline">Low Stock</span>';
            case "out-of-stock": return '<span class="stock-badge destructive">Out of Stock</span>';
            default: return '';
        }
    }

    // Load More Products
    loadMoreProducts() {
        if (this.isLoading) return;
        this.isLoading = true;
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        if (loadMoreBtn) loadMoreBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
        setTimeout(() => {
            this.currentPage++;
            this.renderProducts();
            this.isLoading = false;
            if (loadMoreBtn) loadMoreBtn.innerHTML = 'Load More Products';
        }, 1000);
    }

    // Toggle Wishlist
    toggleWishlist(productId) {
        if (this.wishlist.has(productId)) {
            this.wishlist.delete(productId);
            this.showToast('Removed from wishlist', 'info');
        } else {
            this.wishlist.add(productId);
            this.showToast('Added to wishlist', 'success');
        }
        const wishlistBtn = document.querySelector(`[data-product-id="${productId}"] .product-wishlist`);
        if (wishlistBtn) wishlistBtn.classList.toggle('active');
        this.saveStateToStorage();
        this.renderWishlist();
    }

    // Add to Cart
    addToCart(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return this.showToast('Product not found', 'error');
        if (product.stockStatus === 'out-of-stock') return this.showToast('Product is out of stock', 'warning');
        const existingItem = this.cart.find(item => item.id === productId);
        if (existingItem) existingItem.quantity += 1; else this.cart.push({ ...product, quantity: 1 });
        this.updateCart();
        this.showToast(`${product.name} added to cart`, 'success');
    }

    // Remove from Cart
    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.updateCart();
        this.showToast('Item removed from cart', 'info');
    }

    // Update Cart Quantity
    updateCartQuantity(productId, newQuantity) {
        const item = this.cart.find(item => item.id === productId);
        if (!item) return;
        if (newQuantity <= 0) this.removeFromCart(productId); else { item.quantity = newQuantity; this.updateCart(); }
    }

    // Update Cart
    updateCart() {
        this.updateCartBadge();
        this.renderCartItems();
        this.saveCartToStorage();
    }

    // Update Cart Badge
    updateCartBadge() {
        const cartBadge = document.getElementById('cartBadge');
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        if (cartBadge) {
            cartBadge.textContent = totalItems;
            cartBadge.style.display = totalItems === 0 ? 'none' : 'flex';
        }
    }

    // Render Cart Items
    renderCartItems() {
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        if (!cartItems || !cartTotal) return;
        if (this.cart.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
            cartTotal.textContent = '₹0.00';
            return;
        }
        cartItems.innerHTML = this.cart.map(item => `
            <div class="cart-item" data-cart-id="${item.id}">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <div class="cart-item-price">₹${this.formatPrice(item.price)}</div>
                    <div class="cart-item-quantity">
                        <button onclick="app.updateCartQuantity('${item.id}', ${item.quantity - 1})">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="app.updateCartQuantity('${item.id}', ${item.quantity + 1})">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="app.removeFromCart('${item.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = `₹${this.formatPrice(total)}`;
    }

    // Format Price (Indian Currency)
    formatPrice(price) { return price.toLocaleString('en-IN'); }

    // Show Toast Notification
    showToast(message, type = 'info') {
        const toastContainer = document.getElementById('toastContainer');
        if (!toastContainer) return;
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <div class="toast-content">
                <span>${message}</span>
                <button onclick="this.parentElement.parentElement.remove()" class="toast-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        toastContainer.appendChild(toast);
        setTimeout(() => { if (toast.parentElement) toast.remove(); }, 5000);
    }

    // Handle Newsletter Subscription
    async handleNewsletterSubscription(e) {
        e.preventDefault();
        const emailInput = e.target.querySelector('.newsletter-input');
        const email = emailInput ? emailInput.value : '';
        if (email && this.isValidEmail(email)) {
            try {
                await fetch('/api/newsletter', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) });
                this.showToast('Thank you for subscribing!', 'success');
                e.target.reset();
            } catch (_) {
                this.showToast('Subscribed locally. Backend not reachable.', 'info');
            }
        } else {
            this.showToast('Please enter a valid email address', 'error');
        }
    }

    // Validate Email
    isValidEmail(email) { const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; return emailRegex.test(email); }

    // Handle Outside Click
    handleOutsideClick(e) {
        const cartSidebar = document.getElementById('cartSidebar');
        if (cartSidebar && cartSidebar.classList.contains('active') && !cartSidebar.contains(e.target) && !e.target.closest('#cartBtn')) {
            cartSidebar.classList.remove('active');
        }
    }

    // Save Cart to Local Storage
    saveCartToStorage() {
        localStorage.setItem('cartconquer_cart', JSON.stringify(this.cart));
        localStorage.setItem('cartconquer_wishlist', JSON.stringify(Array.from(this.wishlist)));
    }

    // Load Cart from Local Storage
    loadCartFromStorage() {
        const savedCart = localStorage.getItem('cartconquer_cart');
        const savedWishlist = localStorage.getItem('cartconquer_wishlist');
        if (savedCart) { this.cart = JSON.parse(savedCart); this.updateCart(); }
        if (savedWishlist) { this.wishlist = new Set(JSON.parse(savedWishlist)); }
    }

    // Scroll to a specific section
    scrollToSection(selector) {
        const el = document.querySelector(selector);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const nav = document.getElementById('nav');
        if (nav && nav.classList.contains('active')) nav.classList.remove('active');
        const profileDropdown = document.getElementById('profileDropdown');
        if (profileDropdown) profileDropdown.style.display = 'none';
    }

    // Toggle Sign In Modal
    toggleSignInModal(forceState = null) {
        const modal = document.getElementById('signInModal');
        if (!modal) return;
        const willOpen = forceState === null ? !modal.classList.contains('active') : forceState;
        modal.classList.toggle('active', willOpen);
        if (willOpen) {
            const nameInput = document.getElementById('authName');
            if (nameInput) nameInput.focus();
        }
    }

    // Handle Sign In
    handleSignIn(e) {
        e.preventDefault();
        const name = (document.getElementById('authName') || {}).value || '';
        const email = (document.getElementById('authEmail') || {}).value || '';
        if (!name || !this.isValidEmail(email)) {
            this.showToast('Enter a valid name and email', 'error');
            return;
        }
        this.user = { name, email };
        this.saveStateToStorage();
        this.refreshAccountUI();
        this.toggleSignInModal(false);
        this.showToast(`Signed in as ${name}`, 'success');
        this.scrollToSection('#profile');
    }

    // Sign Out
    signOut() {
        this.user = null;
        this.saveStateToStorage();
        this.refreshAccountUI();
        this.showToast('Signed out', 'info');
    }

    // Refresh Account UI
    refreshAccountUI() {
        const signInLink = document.getElementById('signInLink');
        const signOutLink = document.getElementById('signOutLink');
        const profileDetails = document.getElementById('profileDetails');
        if (this.user) {
            if (signInLink) signInLink.style.display = 'none';
            if (signOutLink) signOutLink.style.display = 'block';
            if (profileDetails) profileDetails.textContent = `${this.user.name} (${this.user.email})`;
        } else {
            if (signInLink) signInLink.style.display = 'block';
            if (signOutLink) signOutLink.style.display = 'none';
            if (profileDetails) profileDetails.textContent = 'Sign in to view your profile details.';
        }
    }

    // Render Wishlist
    renderWishlist() {
        const wishlistGrid = document.getElementById('wishlistGrid');
        if (!wishlistGrid) return;
        const items = this.products.filter(p => this.wishlist.has(p.id));
        if (items.length === 0) {
            wishlistGrid.innerHTML = '<div class="product-card"><div class="product-content"><p class="review-count">Your wishlist is empty.</p></div></div>';
            return;
        }
        wishlistGrid.innerHTML = items.map(p => this.createProductCard(p)).join('');
    }

    // Render Orders
    renderOrders() {
        const ordersList = document.getElementById('ordersList');
        if (!ordersList) return;
        if (!this.user) {
            ordersList.innerHTML = '<div class="order-card"><div class="order-header"><span>Orders</span></div><div class="review-count">Sign in to view your orders.</div></div>';
            return;
        }
        if (this.orders.length === 0) {
            ordersList.innerHTML = '<div class="order-card"><div class="order-header"><span>No orders yet</span></div><div class="review-count">Your orders will appear here after checkout.</div></div>';
            return;
        }
        ordersList.innerHTML = this.orders.map((o, idx) => {
            const itemsHtml = o.items.map(it => `<li>${it.name} x ${it.quantity} — ₹${this.formatPrice(it.price * it.quantity)}</li>`).join('');
            return `
                <div class="order-card">
                    <div class="order-header"><span>Order #${idx + 1}</span><span>Total: ₹${this.formatPrice(o.total)}</span></div>
                    <ul style="padding-left:20px;">${itemsHtml}</ul>
                    <div class="review-count" style="margin-top:8px;">Placed on ${o.date}</div>
                </div>
            `;
        }).join('');
    }

    // Persist and restore user, orders, cart, wishlist
    saveStateToStorage() {
        localStorage.setItem('cartconquer_cart', JSON.stringify(this.cart));
        localStorage.setItem('cartconquer_wishlist', JSON.stringify(Array.from(this.wishlist)));
        localStorage.setItem('cartconquer_user', JSON.stringify(this.user));
        localStorage.setItem('cartconquer_orders', JSON.stringify(this.orders));
    }

    loadStateFromStorage() {
        const savedCart = localStorage.getItem('cartconquer_cart');
        const savedWishlist = localStorage.getItem('cartconquer_wishlist');
        const savedUser = localStorage.getItem('cartconquer_user');
        const savedOrders = localStorage.getItem('cartconquer_orders');
        if (savedCart) { this.cart = JSON.parse(savedCart); this.updateCart(); }
        if (savedWishlist) { this.wishlist = new Set(JSON.parse(savedWishlist)); }
        if (savedUser) { try { this.user = JSON.parse(savedUser); } catch (_) {} }
        if (savedOrders) { try { this.orders = JSON.parse(savedOrders); } catch (_) {} }
    }

    // Checkout Function (extended to save orders)
    checkout() {
        if (this.cart.length === 0) return this.showToast('Your cart is empty', 'warning');
        if (!this.user) {
            this.showToast('Please sign in to checkout', 'warning');
            this.toggleSignInModal(true);
            return;
        }
        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const order = { items: this.cart.map(c => ({ id: c.id, name: c.name, price: c.price, quantity: c.quantity })), total, date: new Date().toLocaleString('en-IN') };
        this.showToast('Processing checkout...', 'info');
        setTimeout(() => {
            this.orders.unshift(order);
            this.cart = [];
            this.updateCart();
            this.saveStateToStorage();
            this.renderOrders();
            this.toggleCartSidebar();
            this.showToast(`Order placed successfully! Total: ₹${this.formatPrice(total)}`, 'success');
            this.scrollToSection('#orders');
        }, 1200);
    }
}

// Initialize the application
let app;

document.addEventListener('DOMContentLoaded', () => {
    app = new CartConquer();
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) checkoutBtn.addEventListener('click', () => app.checkout());
    // Smooth scrolling for any remaining hash links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href') || '';
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});

// Add CSS for cart items and additional styling
const additionalStyles = `
    .cart-item {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
        border-bottom: 1px solid var(--border-light);
    }
    
    .cart-item:last-child {
        border-bottom: none;
    }
    
    .cart-item-image {
        width: 60px;
        height: 60px;
        object-fit: cover;
        border-radius: var(--radius-md);
    }
    
    .cart-item-details {
        flex: 1;
    }
    
    .cart-item-name {
        font-weight: 600;
        margin-bottom: 0.5rem;
        font-size: var(--font-size-sm);
    }
    
    .cart-item-price {
        color: var(--primary);
        font-weight: 600;
        margin-bottom: 0.5rem;
    }
    
    .cart-item-quantity {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .cart-item-quantity button {
        background: var(--surface);
        border: 1px solid var(--border);
        width: 24px;
        height: 24px;
        border-radius: var(--radius-sm);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: var(--font-size-sm);
    }
    
    .cart-item-quantity button:hover {
        background: var(--border-light);
    }
    
    .cart-item-remove {
        background: none;
        border: none;
        color: var(--error);
        cursor: pointer;
        padding: 0.5rem;
        border-radius: var(--radius-sm);
        transition: background-color var(--transition-fast);
    }
    
    .cart-item-remove:hover {
        background: var(--surface);
    }
    
    .empty-cart {
        text-align: center;
        color: var(--text-secondary);
        padding: 2rem;
    }
    
    .toast-content {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    
    .toast-close {
        background: none;
        border: none;
        color: var(--text-secondary);
        cursor: pointer;
        padding: 0.25rem;
        margin-left: 1rem;
    }
    
    .toast-close:hover {
        color: var(--text-primary);
    }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);
