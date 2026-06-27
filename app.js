// --- SHARED PRODUCT DATABASE ---
const PRODUCTS = [
    // Men's Wear
    {
        id: 1,
        name: "Checked Cotton Casual Shirt",
        brand: "ROADSTER",
        category: "men",
        price: 699,
        origPrice: 1399,
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80",
        sizes: ["S", "M", "L", "XL"],
        rating: 4.1,
        ratingCount: 1240,
        description: "Crafted in pure cotton, this checked shirt features long sleeves, a button placket, a curved hem, and a patch pocket. Ideal for smart-casual wear."
    },
    {
        id: 2,
        name: "Solid Sporty Bomber Jacket",
        brand: "WROGN",
        category: "men",
        price: 1899,
        origPrice: 3799,
        image: "https://images.unsplash.com/photo-1505022610485-0249ba5b3675?auto=format&fit=crop&w=600&q=80",
        sizes: ["M", "L", "XL"],
        rating: 4.5,
        ratingCount: 890,
        description: "Polyester shell with lightweight lining. Mock collar, zip closure, ribbed hem and cuffs. Designed to keep you warm and stylish."
    },
    {
        id: 3,
        name: "Men Slim Fit Cotton Tee",
        brand: "HRX",
        category: "men",
        price: 499,
        origPrice: 999,
        image: "https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=600&q=80",
        sizes: ["S", "M", "L"],
        rating: 4.2,
        ratingCount: 3450,
        description: "Designed for active lifestyle. High absorption Rapid Dry fabric pulls moisture away from the skin. Extremely breathable and lightweight."
    },
    {
        id: 4,
        name: "Classic Regular Fit Denim Jeans",
        brand: "ELITSA SIGNATURE",
        category: "men",
        price: 1299,
        origPrice: 2599,
        image: "https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?auto=format&fit=crop&w=600&q=80",
        sizes: ["30", "32", "34", "36"],
        rating: 4.3,
        ratingCount: 1670,
        description: "Medium wash blue denim jeans, mid-rise, regular stretch, button and zip closure. A wardrobe staple that pairs with everything."
    },
    {
        id: 5,
        name: "Premium Linen Structured Blazer",
        brand: "LOUIS PHILIPPE",
        category: "men",
        price: 3499,
        origPrice: 6999,
        image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=600&q=80",
        sizes: ["M", "L", "XL"],
        rating: 4.7,
        ratingCount: 420,
        description: "Tailored fit blazer in premium organic linen blend. Single-breasted, dual button opening, padded shoulders. Excellent for meetings and dining."
    },
    {
        id: 6,
        name: "Active Comfort Trainers",
        brand: "PUMA",
        category: "men",
        price: 1999,
        origPrice: 3999,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80",
        sizes: ["7", "8", "9", "10"],
        rating: 4.4,
        ratingCount: 2280,
        description: "Ergonomic mesh trainers with dynamic cushioning mid-sole and grippy rubber outsole. Ideal for jogs, workout, and active walking."
    },
    // Women's Wear
    {
        id: 7,
        name: "Floral A-Line Summer Dress",
        brand: "ZARA",
        category: "women",
        price: 1499,
        origPrice: 2999,
        image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=600&q=80",
        sizes: ["XS", "S", "M", "L"],
        rating: 4.3,
        ratingCount: 940,
        description: "Feminine floral pattern summer dress with adjustable spaghetti shoulder straps and flowy flared hem. Soft, breathable viscose fabric."
    },
    {
        id: 8,
        name: "Premium Classic Trench Coat",
        brand: "MANGO",
        category: "women",
        price: 3999,
        origPrice: 7999,
        image: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=600&q=80",
        sizes: ["S", "M", "L", "XL"],
        rating: 4.6,
        ratingCount: 510,
        description: "Double-breasted long trench coat with waist-belt closure, lapel collar, and side pockets. Weather resistant finish for premium longevity."
    },
    {
        id: 9,
        name: "Casual Relaxed Knit Sweater",
        brand: "VERO MODA",
        category: "women",
        price: 799,
        origPrice: 1599,
        image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=600&q=80",
        sizes: ["S", "M", "L"],
        rating: 4.1,
        ratingCount: 1120,
        description: "Lightweight loose knit cotton blend sweater featuring a round neck and drop shoulders. Perfect layer for cool evenings."
    },
    {
        id: 10,
        name: "Elegant Satin Evening Gown",
        brand: "ELITSA SIGNATURE",
        category: "women",
        price: 4599,
        origPrice: 9199,
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=600&q=80",
        sizes: ["S", "M", "L"],
        rating: 4.8,
        ratingCount: 230,
        description: "Stunning cowl-neck floor length gown in heavy satin silk. Features thigh-high leg slit and delicate cross strap back closure."
    },
    {
        id: 11,
        name: "Suede Block Heel Ankle Boots",
        brand: "H&M",
        category: "women",
        price: 2499,
        origPrice: 4999,
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80",
        sizes: ["5", "6", "7", "8"],
        rating: 4.4,
        ratingCount: 780,
        description: "Genuine suede ankle-high boots with stable 2.5 inch block heels. Inner side zip closure and cushioned insoles for comfortable walk."
    },
    {
        id: 12,
        name: "Classic Quilted Leather Handbag",
        brand: "LAVIE",
        category: "women",
        price: 1299,
        origPrice: 2599,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80",
        sizes: ["One Size"],
        rating: 4.5,
        ratingCount: 1460,
        description: "Quilted vegan leather bag with gold metallic strap weave. Spacious double compartments with zip pocket partitions inside."
    },
    // Kids' Toys
    {
        id: 13,
        name: "Creator Space Shuttle Explorer",
        brand: "LEGO",
        category: "kids",
        price: 1799,
        origPrice: 2499,
        image: "https://images.unsplash.com/photo-1607457561901-e6ec3a6516cf?auto=format&fit=crop&w=600&q=80",
        sizes: ["6-8 Yrs", "9-12 Yrs"],
        rating: 4.7,
        ratingCount: 830,
        description: "Inspire space exploration. Build a high-detailed Space Shuttle with opening cargo doors containing a robotic arm satellite."
    },
    {
        id: 14,
        name: "Soft Plush Teddy Bear",
        brand: "FISHER-PRICE",
        category: "kids",
        price: 499,
        origPrice: 999,
        image: "https://images.unsplash.com/photo-1559251606-c623743a6d76?auto=format&fit=crop&w=600&q=80",
        sizes: ["0-2 Yrs", "3-5 Yrs"],
        rating: 4.9,
        ratingCount: 1980,
        description: "Ultra-soft premium plush fabric, hypoallergenic filling, embroidered eyes. Absolutely safe and huggable for newborn babies."
    },
    {
        id: 15,
        name: "Wooden Building Blocks Set",
        brand: "CLASSIC TOYS",
        category: "kids",
        price: 699,
        origPrice: 1199,
        image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=600&q=80",
        sizes: ["2-4 Yrs", "5-7 Yrs"],
        rating: 4.6,
        ratingCount: 1150,
        description: "Set of 50 solid wood block shapes painted with non-toxic, lead-free child-safe colors. Encourages motor skills and shape recognition."
    },
    {
        id: 16,
        name: "Electronic Express Train Track Set",
        brand: "HAMLEYS",
        category: "kids",
        price: 1999,
        origPrice: 3299,
        image: "https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&w=600&q=80",
        sizes: ["5-7 Yrs", "8-11 Yrs"],
        rating: 4.5,
        ratingCount: 620,
        description: "Motorized model train with authentic sounds, steam, and headlight. Includes 16 feet of modular tracks for creative setups."
    },
    {
        id: 17,
        name: "Stunt Track Loop Playset",
        brand: "HOT WHEELS",
        category: "kids",
        price: 999,
        origPrice: 1499,
        image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=600&q=80",
        sizes: ["3-5 Yrs", "6-8 Yrs"],
        rating: 4.4,
        ratingCount: 970,
        description: "Double loop launcher with crash barriers and score board. Includes two 1:64 scale die-cast sports cars. Pure action and fun."
    },
    {
        id: 18,
        name: "World Map Cardboard Puzzle",
        brand: "RAVENSBURGER",
        category: "kids",
        price: 399,
        origPrice: 699,
        image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=600&q=80",
        sizes: ["6-8 Yrs", "9-12 Yrs"],
        rating: 4.3,
        ratingCount: 780,
        description: "150 high-precision interlocking cardboard puzzle pieces. Beautifully illustrated animals, monuments, and geography of the world."
    }
];

// --- LOCALSTORAGE UTILITIES ---
function getWishlist() {
    return JSON.parse(localStorage.getItem('elitsa_wishlist')) || [];
}

function saveWishlist(list) {
    localStorage.setItem('elitsa_wishlist', JSON.stringify(list));
}

function getBag() {
    return JSON.parse(localStorage.getItem('elitsa_bag')) || [];
}

function saveBag(list) {
    localStorage.setItem('elitsa_bag', JSON.stringify(list));
}

function getUser() {
    return JSON.parse(localStorage.getItem('elitsa_user')) || { isLoggedIn: false, phone: '' };
}

function saveUser(user) {
    localStorage.setItem('elitsa_user', JSON.stringify(user));
}

function getOrders() {
    return JSON.parse(localStorage.getItem('elitsa_orders')) || [];
}

function saveOrders(list) {
    localStorage.setItem('elitsa_orders', JSON.stringify(list));
}

// --- SHARED DOM UPDATES ---
function updateHeader() {
    const wishlistCount = document.getElementById('wishlist-count');
    const bagCount = document.getElementById('bag-count');
    const profileText = document.getElementById('profile-text');

    const wList = getWishlist();
    const bList = getBag();
    const user = getUser();

    // Update Wishlist Badge
    if (wishlistCount) {
        wishlistCount.textContent = wList.length;
        if (wList.length > 0) {
            wishlistCount.classList.add('visible');
        } else {
            wishlistCount.classList.remove('visible');
        }
    }

    // Update Bag Badge
    if (bagCount) {
        const totalQty = bList.reduce((sum, item) => sum + item.quantity, 0);
        bagCount.textContent = totalQty;
        if (totalQty > 0) {
            bagCount.classList.add('visible');
        } else {
            bagCount.classList.remove('visible');
        }
    }

    // Update Profile Text
    if (profileText) {
        profileText.textContent = user.isLoggedIn ? "Account" : "Profile";
    }

    // Update Active Nav Class
    const path = window.location.pathname;
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
        const href = btn.getAttribute('href');
        
        if (path.endsWith('index.html') || path === '/' || path.endsWith('/')) {
            if (href.includes('index.html')) btn.classList.add('active');
        } else if (path.includes('category.html')) {
            const cat = btn.getAttribute('data-category');
            const urlParams = new URLSearchParams(window.location.search);
            const currentCat = urlParams.get('c');
            if (cat && currentCat === cat) {
                btn.classList.add('active');
            }
        }
    });
}

// --- TOAST ALERTS SYSTEM ---
function showToast(message, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    
    let iconHtml = '';
    if (type === 'success') iconHtml = '<span class="toast-success-icon">✓</span>';
    else if (type === 'info') iconHtml = '<span style="color: #2196f3;">ℹ</span>';
    else if (type === 'error') iconHtml = '<span style="color: #ff3f6c;">⚠</span>';

    toast.innerHTML = `${iconHtml}<span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('hide');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// --- CREATE PRODUCT CARD ELEMENT ---
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-id', product.id);

    const discount = Math.round(((product.origPrice - product.price) / product.origPrice) * 100);
    const inWishlist = getWishlist().includes(product.id);

    let starsHtml = '';
    const fullStars = Math.floor(product.rating);
    for (let i = 0; i < 5; i++) {
        starsHtml += (i < fullStars) ? '<span class="stars-yellow">★</span>' : '<span class="stars-yellow" style="color: #e0e0e0;">★</span>';
    }

    card.innerHTML = `
        <div class="product-img-wrapper">
            <img src="${product.image}" alt="${product.name}">
            <button class="wishlist-icon-btn ${inWishlist ? 'active' : ''}" data-id="${product.id}">
                <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
            </button>
        </div>
        <div class="product-info-wrapper">
            <div>
                <div class="product-brand">${product.brand}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-rating">
                    ${starsHtml}
                    <span>(${product.rating})</span>
                </div>
            </div>
            <div class="product-price-wrapper">
                <span class="current-price">₹${product.price}</span>
                <span class="original-price">₹${product.origPrice}</span>
                <span class="discount-percent">(${discount}% OFF)</span>
            </div>
        </div>
    `;

    // Click card -> redirect to product.html
    card.addEventListener('click', (e) => {
        if (e.target.closest('.wishlist-icon-btn')) return;
        window.location.href = `product.html?id=${product.id}`;
    });

    // Wishlist click
    const wishBtn = card.querySelector('.wishlist-icon-btn');
    wishBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleWishlistItem(product.id, wishBtn);
    });

    return card;
}

function toggleWishlistItem(productId, buttonElement = null) {
    const list = getWishlist();
    const index = list.indexOf(productId);
    const product = PRODUCTS.find(p => p.id === productId);

    if (index === -1) {
        list.push(productId);
        showToast(`Added to Wishlist: ${product.name}`, 'success');
        if (buttonElement) buttonElement.classList.add('active');
    } else {
        list.splice(index, 1);
        showToast(`Removed from Wishlist: ${product.name}`, 'info');
        if (buttonElement) buttonElement.classList.remove('active');
    }

    saveWishlist(list);
    updateHeader();

    // Trigger page-specific re-renders if active
    if (window.location.pathname.includes('wishlist.html')) {
        renderWishlistPage();
    }
}

// --- DYNAMIC CONFETTI SUCCESS FLOW ---
function triggerConfetti(container = document.body) {
    for (let i = 0; i < 40; i++) {
        const particle = document.createElement('div');
        particle.className = 'confetti-particle';
        
        const colors = ['#ff3f6c', '#fd913c', '#03a685', '#2196f3', '#ffeb3b'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100;
        const size = Math.random() * 7 + 4;
        const duration = Math.random() * 1.5 + 1;
        const delay = Math.random() * 0.3;

        particle.style.cssText = `
            position: absolute;
            top: 20%;
            left: ${left}%;
            width: ${size}px;
            height: ${size}px;
            background-color: ${randomColor};
            border-radius: 50%;
            opacity: 0.8;
            pointer-events: none;
            z-index: 9999;
            transform: translateY(0) rotate(0deg);
            animation: fall ${duration}s cubic-bezier(0.1, 0.8, 0.3, 1) ${delay}s forwards;
        `;

        if (!document.getElementById('confetti-keyframes')) {
            const style = document.createElement('style');
            style.id = 'confetti-keyframes';
            style.innerHTML = `
                @keyframes fall {
                    0% { transform: translateY(0) rotate(0deg); opacity: 1; }
                    100% { transform: translateY(220px) translateX(${Math.random() * 50 - 25}px) rotate(${Math.random() * 360}deg); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }

        container.appendChild(particle);
        setTimeout(() => particle.remove(), (duration + delay) * 1000);
    }
}


// ==========================================
//          PAGE SPECIFIC LOGIC
// ==========================================

// --- HOME PAGE (`index.html`) ---
function initHomePage() {
    const trendingGrid = document.getElementById('trending-grid');
    if (!trendingGrid) return;
    
    // Choose 4 trending items
    const trendingItems = [PRODUCTS[0], PRODUCTS[6], PRODUCTS[12], PRODUCTS[3]];
    trendingGrid.innerHTML = '';
    trendingItems.forEach(p => {
        trendingGrid.appendChild(createProductCard(p));
    });
}

// --- CATEGORY PAGE (`category.html`) ---
function initCategoryPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const catParam = urlParams.get('c');
    const searchParam = urlParams.get('search');

    const categoryTitle = document.getElementById('category-title');
    const productCountText = document.getElementById('product-count');
    const categoryProductGrid = document.getElementById('category-product-grid');
    const noProductsMsg = document.getElementById('no-products-msg');
    const sortSelector = document.getElementById('sort-selector');
    const clearFiltersBtn = document.getElementById('clear-filters');
    const sizeOptionsContainer = document.getElementById('size-options-container');

    let currentCategory = catParam;

    // Set title
    if (categoryTitle) {
        if (currentCategory === 'men') categoryTitle.textContent = "Men's Wear";
        else if (currentCategory === 'women') categoryTitle.textContent = "Women's Wear";
        else if (currentCategory === 'kids') categoryTitle.textContent = "Kid's Toys";
        else if (searchParam) categoryTitle.textContent = `Search Results for "${searchParam}"`;
        else categoryTitle.textContent = "All Products";
    }

    // Populate Size filters
    if (sizeOptionsContainer) {
        sizeOptionsContainer.innerHTML = '';
        let sizes = [];
        if (currentCategory === 'men' || currentCategory === 'women') {
            sizes = ["XS", "S", "M", "L", "XL", "30", "32", "34", "36", "One Size"];
        } else if (currentCategory === 'kids') {
            sizes = ["0-2 Yrs", "2-4 Yrs", "3-5 Yrs", "5-7 Yrs", "6-8 Yrs", "9-12 Yrs"];
        } else {
            sizes = ["S", "M", "L", "XL", "3-5 Yrs", "6-8 Yrs", "9-12 Yrs"];
        }

        sizes.forEach(sz => {
            const chip = document.createElement('span');
            chip.className = 'size-chip';
            chip.textContent = sz;
            chip.setAttribute('data-value', sz);
            chip.addEventListener('click', () => {
                chip.classList.toggle('selected');
                renderFilteredProducts();
            });
            sizeOptionsContainer.appendChild(chip);
        });
    }

    function getCheckedPriceRanges() {
        const checked = [];
        document.querySelectorAll('.price-filter:checked').forEach(cb => checked.push(cb.value));
        return checked;
    }

    function getCheckedSizes() {
        const checked = [];
        document.querySelectorAll('.size-chip.selected').forEach(chip => checked.push(chip.getAttribute('data-value')));
        return checked;
    }

    function renderFilteredProducts() {
        if (!categoryProductGrid) return;
        categoryProductGrid.innerHTML = '';

        let items = PRODUCTS;

        // Filter by category
        if (currentCategory) {
            items = items.filter(p => p.category === currentCategory);
        }

        // Filter by search
        if (searchParam) {
            const query = searchParam.toLowerCase().trim();
            items = items.filter(p => 
                p.name.toLowerCase().includes(query) ||
                p.brand.toLowerCase().includes(query) ||
                p.category.toLowerCase().includes(query)
            );
        }

        // Filter by price checkboxes
        const priceRanges = getCheckedPriceRanges();
        if (priceRanges.length > 0) {
            items = items.filter(p => {
                return priceRanges.some(range => {
                    if (range === 'under-500') return p.price < 500;
                    if (range === '500-1000') return p.price >= 500 && p.price <= 1000;
                    if (range === 'above-1000') return p.price > 1000;
                    return false;
                });
            });
        }

        // Filter by sizes
        const selectedSizes = getCheckedSizes();
        if (selectedSizes.length > 0) {
            items = items.filter(p => {
                return p.sizes.some(sz => selectedSizes.includes(sz));
            });
        }

        // Sort items
        const sortVal = sortSelector ? sortSelector.value : 'recommended';
        if (sortVal === 'price-low') {
            items.sort((a, b) => a.price - b.price);
        } else if (sortVal === 'price-high') {
            items.sort((a, b) => b.price - a.price);
        } else if (sortVal === 'rating') {
            items.sort((a, b) => b.rating - a.rating);
        }

        if (productCountText) {
            productCountText.textContent = `${items.length} items`;
        }

        if (items.length === 0) {
            if (noProductsMsg) noProductsMsg.style.display = 'block';
            categoryProductGrid.style.display = 'none';
        } else {
            if (noProductsMsg) noProductsMsg.style.display = 'none';
            categoryProductGrid.style.display = 'grid';

            items.forEach(product => {
                categoryProductGrid.appendChild(createProductCard(product));
            });
        }
    }

    // Attach listeners
    document.querySelectorAll('.price-filter').forEach(cb => {
        cb.addEventListener('change', renderFilteredProducts);
    });

    if (sortSelector) {
        sortSelector.addEventListener('change', renderFilteredProducts);
    }

    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', () => {
            document.querySelectorAll('.price-filter').forEach(cb => cb.checked = false);
            document.querySelectorAll('.size-chip').forEach(chip => chip.classList.remove('selected'));
            if (sortSelector) sortSelector.value = 'recommended';
            renderFilteredProducts();
        });
    }

    renderFilteredProducts();
}

// --- PRODUCT DETAILS PAGE (`product.html`) ---
function initProductPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const prodId = parseInt(urlParams.get('id'));
    const product = PRODUCTS.find(p => p.id === prodId);

    if (!product) {
        // Redirect to index or show error
        document.querySelector('main').innerHTML = `
            <div class="empty-state">
                <h3>Product Not Found</h3>
                <p>We couldn't find the product you were looking for.</p>
                <a href="index.html" class="btn-primary shop-now-btn">Back to Home</a>
            </div>
        `;
        return;
    }

    // Populate specs
    const detailImg = document.getElementById('detail-product-img');
    const detailBrand = document.getElementById('detail-product-brand');
    const detailName = document.getElementById('detail-product-name');
    const detailStars = document.getElementById('detail-product-stars');
    const detailRatingCount = document.getElementById('detail-product-rating-count');
    const detailPrice = document.getElementById('detail-product-price');
    const detailOrigPrice = document.getElementById('detail-product-orig-price');
    const detailDiscount = document.getElementById('detail-product-discount');
    const detailDesc = document.getElementById('detail-product-description');
    const detailSizeContainer = document.getElementById('detail-size-container');
    const sizeError = document.getElementById('detail-size-error');
    
    const detailAddBagBtn = document.getElementById('detail-add-to-bag');
    const detailAddWishlistBtn = document.getElementById('detail-add-to-wishlist');
    
    if (detailImg) detailImg.src = product.image;
    if (detailBrand) detailBrand.textContent = product.brand;
    if (detailName) detailName.textContent = product.name;
    if (detailRatingCount) detailRatingCount.textContent = `(${product.ratingCount})`;
    if (detailPrice) detailPrice.textContent = `₹${product.price}`;
    if (detailOrigPrice) detailOrigPrice.textContent = `₹${product.origPrice}`;
    
    const discount = Math.round(((product.origPrice - product.price) / product.origPrice) * 100);
    if (detailDiscount) detailDiscount.textContent = `(${discount}% OFF)`;
    if (detailDesc) detailDesc.textContent = product.description;

    // Rating stars
    if (detailStars) {
        let starsHtml = '';
        const fullStars = Math.floor(product.rating);
        for (let i = 0; i < 5; i++) {
            starsHtml += (i < fullStars) ? '★' : '<span style="color: #e0e0e0;">★</span>';
        }
        detailStars.innerHTML = starsHtml;
    }

    // Selected size logic
    let selectedSize = '';
    if (detailSizeContainer) {
        detailSizeContainer.innerHTML = '';
        product.sizes.forEach(sz => {
            const btn = document.createElement('div');
            btn.className = 'size-option';
            btn.textContent = sz;
            btn.addEventListener('click', () => {
                document.querySelectorAll('.size-option').forEach(opt => opt.classList.remove('selected'));
                btn.classList.add('selected');
                selectedSize = sz;
                if (sizeError) sizeError.style.display = 'none';
            });
            detailSizeContainer.appendChild(btn);
        });
    }

    // Toggle wishlist label state
    const updateWishlistBtnStyle = () => {
        if (!detailAddWishlistBtn) return;
        const isWish = getWishlist().includes(product.id);
        if (isWish) {
            detailAddWishlistBtn.textContent = 'WISHLISTED';
            detailAddWishlistBtn.classList.add('btn-primary');
            detailAddWishlistBtn.classList.remove('btn-secondary');
        } else {
            detailAddWishlistBtn.textContent = 'WISHLIST';
            detailAddWishlistBtn.classList.add('btn-secondary');
            detailAddWishlistBtn.classList.remove('btn-primary');
        }
    };
    updateWishlistBtnStyle();

    // Add to Bag action
    if (detailAddBagBtn) {
        detailAddBagBtn.addEventListener('click', () => {
            if (!selectedSize) {
                if (sizeError) sizeError.style.display = 'block';
                return;
            }

            const bagList = getBag();
            const existing = bagList.find(item => item.productId === product.id && item.size === selectedSize);
            if (existing) {
                existing.quantity += 1;
            } else {
                bagList.push({ productId: product.id, size: selectedSize, quantity: 1 });
            }

            saveBag(bagList);
            showToast(`Added to Bag: ${product.name} (Size ${selectedSize})`, 'success');
            updateHeader();
        });
    }

    // Add to Wishlist action
    if (detailAddWishlistBtn) {
        detailAddWishlistBtn.addEventListener('click', () => {
            toggleWishlistItem(product.id);
            updateWishlistBtnStyle();
        });
    }

    // Recommend similar products
    const recommendationsGrid = document.getElementById('recommendations-grid');
    if (recommendationsGrid) {
        recommendationsGrid.innerHTML = '';
        // Find other products in same category
        const similar = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
        similar.forEach(p => {
            recommendationsGrid.appendChild(createProductCard(p));
        });
    }
}

// --- WISHLIST PAGE (`wishlist.html`) ---
function renderWishlistPage() {
    const grid = document.getElementById('wishlist-grid');
    const emptyState = document.getElementById('wishlist-empty-state');
    const countText = document.getElementById('wishlist-total-items');

    const wList = getWishlist();
    if (countText) countText.textContent = wList.length;

    if (!grid) return;
    grid.innerHTML = '';

    if (wList.length === 0) {
        if (emptyState) emptyState.style.display = 'block';
        grid.style.display = 'none';
    } else {
        if (emptyState) emptyState.style.display = 'none';
        grid.style.display = 'grid';

        wList.forEach(id => {
            const p = PRODUCTS.find(prod => prod.id === id);
            if (p) {
                grid.appendChild(createProductCard(p));
            }
        });
    }
}

// --- SHOPPING BAG PAGE (`bag.html`) ---
function initBagPage() {
    const bagContainer = document.getElementById('bag-container');
    const bagItemsContainer = document.getElementById('bag-items');
    
    const bagMrpText = document.getElementById('bag-mrp');
    const bagDiscountText = document.getElementById('bag-discount');
    const bagTotalText = document.getElementById('bag-total');
    const bagTotalQtyText = document.getElementById('bag-total-qty');
    const bagEmptyState = document.getElementById('bag-empty-state');
    const proceedCheckoutBtn = document.getElementById('proceed-checkout-btn');

    function renderBag() {
        const bagList = getBag();
        const totalQty = bagList.reduce((sum, item) => sum + item.quantity, 0);

        if (bagTotalQtyText) bagTotalQtyText.textContent = totalQty;

        if (bagList.length === 0) {
            if (bagEmptyState) bagEmptyState.style.display = 'block';
            if (bagContainer) bagContainer.style.display = 'none';
            return;
        }

        if (bagEmptyState) bagEmptyState.style.display = 'none';
        if (bagContainer) bagContainer.style.display = 'grid';
        if (!bagItemsContainer) return;

        bagItemsContainer.innerHTML = '';

        let totalMrp = 0;
        let totalDiscount = 0;

        bagList.forEach((item, index) => {
            const p = PRODUCTS.find(prod => prod.id === item.productId);
            if (!p) return;

            totalMrp += p.origPrice * item.quantity;
            totalDiscount += (p.origPrice - p.price) * item.quantity;

            const itemCard = document.createElement('div');
            itemCard.className = 'bag-item-card';

            let qtyOptionsHtml = '';
            for (let q = 1; q <= 10; q++) {
                qtyOptionsHtml += `<option value="${q}" ${item.quantity === q ? 'selected' : ''}>${q}</option>`;
            }

            itemCard.innerHTML = `
                <img class="bag-item-img" src="${p.image}" alt="${p.name}">
                <div class="bag-item-details">
                    <div>
                        <div class="bag-item-brand">${p.brand}</div>
                        <div class="bag-item-name">${p.name}</div>
                        <div class="bag-item-meta">
                            <div class="bag-item-select-wrap">
                                Size: <span>${item.size}</span>
                            </div>
                            <div class="bag-item-select-wrap">
                                Qty: 
                                <select class="qty-selector" data-index="${index}">
                                    ${qtyOptionsHtml}
                                </select>
                            </div>
                        </div>
                    </div>
                    <div class="product-price-wrapper">
                        <span class="current-price">₹${p.price * item.quantity}</span>
                        <span class="original-price">₹${p.origPrice * item.quantity}</span>
                    </div>
                </div>
                <button class="bag-item-remove-btn">&times;</button>
            `;

            // Qty change listener
            itemCard.querySelector('.qty-selector').addEventListener('change', (e) => {
                const newQty = parseInt(e.target.value);
                bagList[index].quantity = newQty;
                saveBag(bagList);
                updateHeader();
                renderBag();
            });

            // Remove listener
            itemCard.querySelector('.bag-item-remove-btn').addEventListener('click', () => {
                const name = p.name;
                bagList.splice(index, 1);
                saveBag(bagList);
                showToast(`Removed from Bag: ${name}`, 'info');
                updateHeader();
                renderBag();
            });

            bagItemsContainer.appendChild(itemCard);
        });

        // Set text
        if (bagMrpText) bagMrpText.textContent = `₹${totalMrp}`;
        if (bagDiscountText) bagDiscountText.textContent = `-₹${totalDiscount}`;
        if (bagTotalText) bagTotalText.textContent = `₹${totalMrp - totalDiscount}`;
    }

    if (proceedCheckoutBtn) {
        proceedCheckoutBtn.addEventListener('click', () => {
            window.location.href = 'checkout.html';
        });
    }

    renderBag();
}

// --- CHECKOUT PAGE (`checkout.html`) ---
function initCheckoutPage() {
    const formSlider = document.getElementById('formSlider');
    const phoneInput = document.getElementById('phoneInput');
    const continueBtn = document.getElementById('continueBtn');
    const phoneError = document.getElementById('phoneError');
    const otpNumberSpan = document.getElementById('otpNumber');
    const editNumberBtn = document.getElementById('editNumber');
    const otpInputs = document.querySelectorAll('.otp-inputs input');
    const otpTimerSpan = document.getElementById('otpTimer');
    const resendBtn = document.getElementById('resendBtn');
    const verifyBtn = document.getElementById('verifyBtn');
    const backBtn = document.getElementById('backBtn');

    const paymentSection = document.getElementById('payment-section');
    const checkoutSummaryCard = document.getElementById('checkout-summary-card');
    const finalTotalText = document.getElementById('final-total-amount');
    const completePaymentBtn = document.getElementById('complete-payment-btn');

    const checkoutSuccessScreen = document.getElementById('checkout-success-screen');
    const confirmedOrderIdText = document.getElementById('confirmed-order-id');

    // Calculate final billing details
    const bagList = getBag();
    let subtotal = 0;
    bagList.forEach(item => {
        const p = PRODUCTS.find(prod => prod.id === item.productId);
        if (p) subtotal += p.price * item.quantity;
    });

    if (finalTotalText) finalTotalText.textContent = `₹${subtotal}`;

    // Set view initially
    const user = getUser();
    if (user.isLoggedIn) {
        // If already logged in, skip OTP login screen and show payment
        const loginSection = document.getElementById('login-section');
        if (loginSection) loginSection.style.display = 'none';
        if (paymentSection) paymentSection.style.display = 'block';
        if (checkoutSummaryCard) checkoutSummaryCard.style.display = 'block';
    } else {
        // Show login
        const loginSection = document.getElementById('login-section');
        if (loginSection) loginSection.style.display = 'block';
        if (paymentSection) paymentSection.style.display = 'none';
        if (checkoutSummaryCard) checkoutSummaryCard.style.display = 'none';
        if (phoneInput) phoneInput.focus();
    }

    // Phone input typing
    if (phoneInput) {
        phoneInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 10) value = value.substring(0, 10);
            e.target.value = value;
            
            phoneInput.parentNode.classList.remove('error');
            if (phoneError) phoneError.classList.remove('visible');

            if (value.length === 10) {
                continueBtn.disabled = false;
            } else {
                continueBtn.disabled = true;
            }
        });
    }

    // Phone CONTINUE button
    if (continueBtn) {
        continueBtn.addEventListener('click', () => {
            const val = phoneInput.value;
            if (val.length === 10) {
                const formatted = `+91 ${val.slice(0, 5)} ${val.slice(5)}`;
                if (otpNumberSpan) otpNumberSpan.textContent = formatted;

                slideToScreen(1);
                startOtpTimer(30);

                setTimeout(() => otpInputs[0].focus(), 400);
            } else {
                phoneInput.parentNode.classList.add('error');
                if (phoneError) phoneError.classList.add('visible');
            }
        });
    }

    // OTP Box Jumps
    otpInputs.forEach((input, index) => {
        input.addEventListener('input', (e) => {
            const val = e.target.value.replace(/\D/g, '');
            e.target.value = val;

            if (val.length === 1) {
                if (index < otpInputs.length - 1) {
                    otpInputs[index + 1].focus();
                }
            }
            checkOtpCompletion();
        });

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace') {
                if (input.value === '') {
                    if (index > 0) {
                        otpInputs[index - 1].focus();
                        otpInputs[index - 1].value = '';
                    }
                } else {
                    input.value = '';
                }
                checkOtpCompletion();
            }
        });
    });

    function checkOtpCompletion() {
        let otp = '';
        otpInputs.forEach(input => otp += input.value);
        if (verifyBtn) {
            verifyBtn.disabled = (otp.length !== 4);
        }
    }

    function startOtpTimer(seconds) {
        clearInterval(countdownInterval);
        if (resendBtn) resendBtn.style.display = 'none';
        const timerWrapper = document.querySelector('.otp-timer');
        if (timerWrapper) timerWrapper.style.display = 'block';

        let timeLeft = seconds;
        updateTimerDisplay(timeLeft);

        countdownInterval = setInterval(() => {
            timeLeft--;
            updateTimerDisplay(timeLeft);
            if (timeLeft <= 0) {
                clearInterval(countdownInterval);
                if (timerWrapper) timerWrapper.style.display = 'none';
                if (resendBtn) resendBtn.style.display = 'inline-block';
            }
        }, 1000);
    }

    function updateTimerDisplay(seconds) {
        if (!otpTimerSpan) return;
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        const formattedSecs = secs < 10 ? `0${secs}` : secs;
        otpTimerSpan.textContent = `0${mins}:${formattedSecs}`;
    }

    if (resendBtn) {
        resendBtn.addEventListener('click', () => {
            otpInputs.forEach(input => input.value = '');
            if (verifyBtn) verifyBtn.disabled = true;
            startOtpTimer(30);
            otpInputs[0].focus();
        });
    }

    function slideToScreen(index) {
        if (formSlider) {
            const translation = -(index * 33.333);
            formSlider.style.transform = `translateX(${translation}%)`;
        }
    }

    if (editNumberBtn) editNumberBtn.addEventListener('click', goBackToPhoneScreen);
    if (backBtn) backBtn.addEventListener('click', goBackToPhoneScreen);

    function goBackToPhoneScreen() {
        clearInterval(countdownInterval);
        otpInputs.forEach(input => input.value = '');
        if (verifyBtn) verifyBtn.disabled = true;
        slideToScreen(0);
        setTimeout(() => phoneInput.focus(), 400);
    }

    // OTP Verify action
    if (verifyBtn) {
        verifyBtn.addEventListener('click', () => {
            verifyBtn.disabled = true;
            verifyBtn.textContent = 'VERIFYING...';

            setTimeout(() => {
                // Save login state
                const userObj = { isLoggedIn: true, phone: phoneInput.value };
                saveUser(userObj);
                updateHeader();

                slideToScreen(2);
                triggerConfetti(document.querySelector('.checkout-success-container .success-screen'));

                setTimeout(() => {
                    // Hide login section, show payment & checkout fields
                    const loginSection = document.getElementById('login-section');
                    if (loginSection) loginSection.style.display = 'none';
                    if (paymentSection) paymentSection.style.display = 'block';
                    if (checkoutSummaryCard) checkoutSummaryCard.style.display = 'block';
                }, 1500);

            }, 1200);
        });
    }

    // Complete Order Payment button click
    if (completePaymentBtn) {
        completePaymentBtn.addEventListener('click', () => {
            if (bagList.length === 0) return;

            const orderId = 'EL' + Math.floor(100000 + Math.random() * 900000);
            const date = new Date().toLocaleDateString('en-IN', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });

            // Map bag items into full order details
            const orderItems = bagList.map(item => {
                const p = PRODUCTS.find(prod => prod.id === item.productId);
                return {
                    product: p,
                    size: item.size,
                    quantity: item.quantity
                };
            });

            const orderObj = {
                id: orderId,
                date: date,
                items: orderItems,
                total: subtotal,
                status: "Delivery expected within 3-4 working days"
            };

            const ordersList = getOrders();
            ordersList.unshift(orderObj);
            saveOrders(ordersList);

            // Empty cart
            saveBag([]);
            updateHeader();

            // Render Success view
            if (paymentSection) paymentSection.style.display = 'none';
            if (checkoutSummaryCard) checkoutSummaryCard.style.display = 'none';
            if (checkoutSuccessScreen) checkoutSuccessScreen.style.display = 'block';
            if (confirmedOrderIdText) confirmedOrderIdText.textContent = orderId;

            triggerConfetti(document.body);
            showToast("Order placed successfully!", "success");
        });
    }
}

// --- PROFILE ACCOUNT PAGE (`profile.html`) ---
function initProfilePage() {
    const user = getUser();
    if (!user.isLoggedIn) {
        window.location.href = 'checkout.html';
        return;
    }

    const profilePhoneDisplay = document.getElementById('profile-phone-display');
    const profileOrdersList = document.getElementById('profile-orders-list');
    const logoutBtn = document.getElementById('logout-btn');

    if (profilePhoneDisplay) {
        profilePhoneDisplay.textContent = `+91 ${user.phone.slice(0, 5)} ${user.phone.slice(5)}`;
    }

    if (profileOrdersList) {
        profileOrdersList.innerHTML = '';
        const orderHistory = getOrders();

        if (orderHistory.length === 0) {
            profileOrdersList.innerHTML = `
                <div class="no-orders">
                    <p>You haven't placed any orders yet.</p>
                    <a href="index.html" class="btn-primary shop-now-btn" style="margin-top: 15px; text-decoration: none; text-align: center; line-height: 20px;">Shop Now</a>
                </div>
            `;
        } else {
            orderHistory.forEach(order => {
                const card = document.createElement('div');
                card.className = 'order-card';

                const itemsHtml = order.items.map(item => `
                    <div class="order-item-row">
                        <span>${item.product.name} (Size: ${item.size}) x ${item.quantity}</span>
                        <span>₹${item.product.price * item.quantity}</span>
                    </div>
                `).join('');

                card.innerHTML = `
                    <div class="order-header">
                        <span>Order ID: ${order.id}</span>
                        <span>Date: ${order.date}</span>
                    </div>
                    <div class="order-items">
                        ${itemsHtml}
                    </div>
                    <div class="order-footer">
                        <span class="order-status">${order.status}</span>
                        <span>Total: ₹${order.total}</span>
                    </div>
                `;
                profileOrdersList.appendChild(card);
            });
        }
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            saveUser({ isLoggedIn: false, phone: '' });
            saveOrders([]);
            showToast("Logged out successfully.", "info");
            window.location.href = 'index.html';
        });
    }
}

// --- GLOBAL SEARCH BOX ENTER ROUTING ---
function initGlobalSearch() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const val = searchInput.value.trim();
                if (val !== '') {
                    window.location.href = `category.html?search=${encodeURIComponent(val)}`;
                }
            }
        });
    }
}

// --- DOM READY ROUTING DISPATCHER ---
document.addEventListener('DOMContentLoaded', () => {
    updateHeader();
    initGlobalSearch();

    const path = window.location.pathname;

    // Run page specific loaders
    if (path.endsWith('index.html') || path === '/' || path.endsWith('/')) {
        initHomePage();
    } else if (path.includes('category.html')) {
        initCategoryPage();
    } else if (path.includes('product.html')) {
        initProductPage();
    } else if (path.includes('wishlist.html')) {
        renderWishlistPage();
    } else if (path.includes('bag.html')) {
        initBagPage();
    } else if (path.includes('checkout.html')) {
        initCheckoutPage();
    } else if (path.includes('profile.html')) {
        initProfilePage();
    }
});
