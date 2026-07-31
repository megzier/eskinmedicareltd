// Products Database - ALL 36 PRODUCTS WITH PROPER PATHS
const products = [
    // WOUND CARE (10 products)
    {id: 1, name: "Hydrocolloid Dressing 10x10cm", category: "wound", price: 450,
     image: "../assets/img/ADVANCE_WOUND_MED.jpg",
     description: "Advanced wound dressing for chronic wounds"},
    {id: 2, name: "Foam Dressing 15x15cm", category: "wound", price: 650,
     image: "https://m.media-amazon.com/images/I/71+xVdqNbwL._AC_SL1500_.jpg",
     description: "High absorbency foam dressing"},
    {id: 3, name: "Silver Antimicrobial Dressing", category: "wound", price: 1200,
     image: "https://m.media-amazon.com/images/I/61dO9YqxJCL._AC_SL1500_.jpg",
     description: "Antimicrobial protection dressing"},
    {id: 4, name: "Alginate Dressing 10x10cm", category: "wound", price: 800,
     image: "https://m.media-amazon.com/images/I/71Qb5xZH3sL._AC_SL1500_.jpg",
     description: "Calcium alginate for heavy exudate"},
    {id: 5, name: "Hydrogel Sheet Dressing", category: "wound", price: 550,
     image: "https://m.media-amazon.com/images/I/71bTUPZQ7hL._AC_SL1500_.jpg",
     description: "Cooling gel for burns"},
    {id: 6, name: "Transparent Film Dressing", category: "wound", price: 350,
     image: "https://m.media-amazon.com/images/I/71nB0W7qVVL._AC_SL1500_.jpg",
     description: "Waterproof breathable film"},
    {id: 7, name: "NPWT Dressing Kit", category: "wound", price: 3500,
     image: "https://m.media-amazon.com/images/I/61M8hRr7jdL._AC_SL1500_.jpg",
     description: "Negative Pressure system"},
    {id: 8, name: "Wound Cleanser 350ml", category: "wound", price: 450,
     image: "https://m.media-amazon.com/images/I/61qY8Q7DOHL._AC_SL1500_.jpg",
     description: "pH balanced cleanser"},
    {id: 9, name: "Non-Adherent Gauze (50pcs)", category: "wound", price: 300,
     image: "https://m.media-amazon.com/images/I/71wqXZYN5pL._AC_SL1500_.jpg",
     description: "Sterile gauze pads"},
    {id: 10, name: "Medical Adhesive Tape", category: "wound", price: 250,
     image: "https://m.media-amazon.com/images/I/71BfkxZ8ZsL._AC_SL1500_.jpg",
     description: "Hypoallergenic tape"},
    
    // OSTOMY CARE (10 products)
    {id: 11, name: "Premier Closed Pouch (10pcs)", category: "ostomy", price: 2800,
     image: "../assets/img/ostomy-closed.jpg",
     description: "One-piece closed colostomy pouch with filter"},
    {id: 12, name: "Premier Drainable Pouch (10pcs)", category: "ostomy", price: 3200,
     image: "../assets/img/ostomy-drainable.jpg",
     description: "Drainable pouch with Lock n Roll closure"},
    {id: 13, name: "Urostomy Pouches (10pcs)", category: "ostomy", price: 2900,
     image: "../assets/img/ostomy_bag.jpg",
     description: "Urostomy with anti-reflux valve"},
    {id: 14, name: "Barrier Rings (20pcs)", category: "ostomy", price: 1500,
     image: "https://m.media-amazon.com/images/I/71YhF2RqpNL._AC_SL1500_.jpg",
     description: "Moldable barrier rings"},
    {id: 15, name: "Ostomy Paste 60g", category: "ostomy", price: 850,
     image: "https://m.media-amazon.com/images/I/61vF8kN9oNL._AC_SL1200_.jpg",
     description: "Sealing paste"},
    {id: 16, name: "Skin Barrier Wipes (50pcs)", category: "ostomy", price: 950,
     image: "https://m.media-amazon.com/images/I/71NxqmcQWrL._AC_SL1500_.jpg",
     description: "Protective prep wipes"},
    {id: 17, name: "Adhesive Remover Spray", category: "ostomy", price: 750,
     image: "https://m.media-amazon.com/images/I/71wTqPON5jL._AC_SL1500_.jpg",
     description: "Gentle removal spray"},
    {id: 18, name: "Ostomy Support Belt", category: "ostomy", price: 1200,
     image: "https://m.media-amazon.com/images/I/61bZJ3QC7eL._AC_SL1500_.jpg",
     description: "Adjustable belt"},
    {id: 19, name: "Stoma Powder 25g", category: "ostomy", price: 680,
     image: "https://m.media-amazon.com/images/I/61pN8HBDKLL._AC_SL1200_.jpg",
     description: "Moisture absorber"},
    {id: 20, name: "Pouch Deodorizer", category: "ostomy", price: 550,
     image: "https://m.media-amazon.com/images/I/71L6jkYXcuL._AC_SL1500_.jpg",
     description: "Odor eliminator"},
    
    // CONTINENCE CARE (10 products)
    {id: 21, name: "Intermittent Catheters (30pcs)", category: "continence", price: 2500,
     image: "https://m.media-amazon.com/images/I/61kL6yRzYsL._AC_SL1500_.jpg",
     description: "Hydrophilic coated catheters"},
    {id: 22, name: "Urinary Drainage Bag 2L", category: "continence", price: 650,
     image: "https://m.media-amazon.com/images/I/71bN8sGOOKL._AC_SL1500_.jpg",
     description: "Leg bag with valve"},
    {id: 23, name: "Adult Absorbent Brief (20pcs)", category: "continence", price: 1800,
     image: "../assets/img/Continence_Care_Products.jpg",
     description: "Maximum absorbency"},
    {id: 24, name: "Incontinence Pads (30pcs)", category: "continence", price: 1200,
     image: "https://m.media-amazon.com/images/I/81Y9xZH3PYL._AC_SL1500_.jpg",
     description: "Heavy absorbency pads"},
    {id: 25, name: "External Male Catheter (30pcs)", category: "continence", price: 1900,
     image: "https://m.media-amazon.com/images/I/61M5kFqrz5L._AC_SL1500_.jpg",
     description: "Condom catheter"},
    {id: 26, name: "Foley Catheter Kit", category: "continence", price: 450,
     image: "https://m.media-amazon.com/images/I/71Rr4ZqWw6L._AC_SL1500_.jpg",
     description: "Complete sterile kit"},
    {id: 27, name: "Skin Barrier Cream 100ml", category: "continence", price: 850,
     image: "https://m.media-amazon.com/images/I/71G5hM4bVSL._AC_SL1500_.jpg",
     description: "Moisture protection"},
    {id: 28, name: "Bed Pads Waterproof (10pcs)", category: "continence", price: 950,
     image: "https://m.media-amazon.com/images/I/81KnWq+JRBL._AC_SL1500_.jpg",
     description: "60x90cm disposable"},
    {id: 29, name: "Catheter Leg Straps", category: "continence", price: 380,
     image: "https://m.media-amazon.com/images/I/71nY3hPW2LL._AC_SL1500_.jpg",
     description: "Adjustable Velcro"},
    {id: 30, name: "Perineal Wipes (48pcs)", category: "continence", price: 480,
     image: "https://m.media-amazon.com/images/I/81VfJy3ZTSL._AC_SL1500_.jpg",
     description: "pH balanced wipes"},
    
    // ACCESSORIES (6 products)
    {id: 31, name: "Sterile Gauze Roll", category: "accessories", price: 200,
     image: "https://m.media-amazon.com/images/I/71sK8oJKXhL._AC_SL1500_.jpg",
     description: "10cm x 4m roll"},
    {id: 32, name: "Nitrile Gloves (100pcs)", category: "accessories", price: 850,
     image: "https://m.media-amazon.com/images/I/71bqKV9B5qL._AC_SL1500_.jpg",
     description: "Powder-free gloves"},
    {id: 33, name: "Medical Scissors", category: "accessories", price: 350,
     image: "https://m.media-amazon.com/images/I/61YoF5xHUZL._AC_SL1500_.jpg",
     description: "Stainless steel"},
    {id: 34, name: "Digital Thermometer", category: "accessories", price: 450,
     image: "https://m.media-amazon.com/images/I/61pJOsqZ7RL._AC_SL1500_.jpg",
     description: "Fast-reading"},
    {id: 35, name: "Medical Waste Bags (50pcs)", category: "accessories", price: 450,
     image: "https://m.media-amazon.com/images/I/71M9lC5UUHL._AC_SL1500_.jpg",
     description: "Biohazard disposal"},
    {id: 36, name: "Hand Sanitizer 500ml", category: "accessories", price: 380,
     image: "https://m.media-amazon.com/images/I/71mfzJaATFL._AC_SL1500_.jpg",
     description: "70% alcohol gel"}
];

let cart = JSON.parse(localStorage.getItem('eskin_cart')) || [];

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderCart();
    updateCartBadge();
    
    // Add scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.product-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

function renderProducts(filter = 'all') {
    const container = document.getElementById('productsContainer');
    if (!container) return;
    
    const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
    
    container.innerHTML = filtered.map(p => `
        <div class="product-card" style="opacity:0;transform:translateY(20px)">
            <div class="product-image">
                <img src="${p.image}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/400x300/2DD4BF/FFFFFF?text=${encodeURIComponent(p.name)}'">
            </div>
            <div class="product-info">
                <span class="product-category-tag">${p.category.toUpperCase()}</span>
                <h3 class="product-name">${p.name}</h3>
                <p class="product-description">${p.description}</p>
                <div class="product-price">KES ${p.price.toLocaleString()}</div>
                <button class="add-to-cart-btn" onclick="addToCart(${p.id})">🛒 Add to Cart</button>
            </div>
        </div>
    `).join('');
    
    // Re-apply animations after rendering
    setTimeout(() => {
        document.querySelectorAll('.product-card').forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 50);
        });
    }, 100);
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProducts(btn.dataset.category);
    });
});

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(i => i.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCart();
    showNotification('✅ Added to cart!');
}

function updateCart() {
    localStorage.setItem('eskin_cart', JSON.stringify(cart));
    renderCart();
    updateCartBadge();
}

function renderCart() {
    const container = document.getElementById('cartItems');
    if (!container) return;
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <p>Your cart is empty</p>
                <small>Add products to get started</small>
            </div>
        `;
        document.getElementById('cartTotal').textContent = 'KES 0';
        return;
    }
    
    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image" 
                 onerror="this.src='https://via.placeholder.com/80x80/2DD4BF/FFFFFF?text=Product'">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">KES ${(item.price * item.quantity).toLocaleString()}</div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="qty-display">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">×</button>
                </div>
            </div>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    document.getElementById('cartTotal').textContent = `KES ${total.toLocaleString()}`;
}

function updateQuantity(id, change) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) removeFromCart(id);
        else updateCart();
    }
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    updateCart();
    showNotification('Removed from cart');
}

function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    if (badge) {
        const count = cart.reduce((sum, i) => sum + i.quantity, 0);
        badge.textContent = count;
        badge.style.display = count > 0 ? 'flex' : 'none';
    }
}

document.getElementById('cartToggle')?.addEventListener('click', () => {
    document.getElementById('cartSidebar').classList.add('open');
});

document.getElementById('closeCart')?.addEventListener('click', () => {
    document.getElementById('cartSidebar').classList.remove('open');
});

// Available cities for delivery
const availableCities = [
    'Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret',
    'Thika', 'Malindi', 'Kitale', 'Garissa', 'Kakamega',
    'Nyeri', 'Meru', 'Kisii', 'Naivasha', 'Machakos'
];

document.getElementById('checkoutBtn')?.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    openCheckoutModal();
});

function openCheckoutModal() {
    const modal = document.getElementById('checkoutModal');
    if (!modal) return;
    
    // Populate order summary
    const summaryContainer = document.getElementById('orderSummary');
    const total = cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    
    summaryContainer.innerHTML = cart.map(item => `
        <div class="summary-item">
            <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/60x60/2DD4BF/FFFFFF?text=Product'">
            <div class="summary-details">
                <div class="summary-name">${item.name}</div>
                <div class="summary-qty">Qty: ${item.quantity} × KES ${item.price.toLocaleString()}</div>
            </div>
            <div class="summary-price">KES ${(item.price * item.quantity).toLocaleString()}</div>
        </div>
    `).join('');
    
    document.getElementById('modalTotal').textContent = `KES ${total.toLocaleString()}`;
    
    // Populate city dropdown
    const citySelect = document.getElementById('citySelect');
    citySelect.innerHTML = '<option value="">Select your city...</option>' +
        availableCities.map(city => `<option value="${city}">${city}</option>`).join('') +
        '<option value="other">Other (Type manually)</option>';
    
    // Reset form
    document.getElementById('customCity').style.display = 'none';
    document.getElementById('customCityInput').value = '';
    document.getElementById('specificLocation').value = '';
    document.getElementById('customerName').value = '';
    document.getElementById('customerPhone').value = '';
    
    modal.style.display = 'flex';
}

function closeCheckoutModal() {
    document.getElementById('checkoutModal').style.display = 'none';
}

function handleCityChange() {
    const citySelect = document.getElementById('citySelect');
    const customCity = document.getElementById('customCity');
    
    if (citySelect.value === 'other') {
        customCity.style.display = 'block';
    } else {
        customCity.style.display = 'none';
    }
}

function confirmOrder() {
    const citySelect = document.getElementById('citySelect').value;
    const customCityInput = document.getElementById('customCityInput').value.trim();
    const specificLocation = document.getElementById('specificLocation').value.trim();
    const customerName = document.getElementById('customerName').value.trim();
    const customerPhone = document.getElementById('customerPhone').value.trim();
    
    // Validation
    if (!citySelect) {
        alert('Please select your city');
        return;
    }
    
    if (citySelect === 'other' && !customCityInput) {
        alert('Please enter your city name');
        return;
    }
    
    if (!specificLocation) {
        alert('Please enter your specific location');
        return;
    }
    
    if (!customerName) {
        alert('Please enter your name');
        return;
    }
    
    if (!customerPhone) {
        alert('Please enter your phone number');
        return;
    }
    
    const finalCity = citySelect === 'other' ? customCityInput : citySelect;
    
    // Build WhatsApp message
    let msg = '*🛒 ESKIN MEDICARE - Product Order*%0A%0A';
    
    msg += '*👤 CUSTOMER DETAILS:*%0A';
    msg += `*Name:* ${customerName}%0A`;
    msg += `*Phone:* ${customerPhone}%0A%0A`;
    
    msg += '*📦 ORDER DETAILS:*%0A';
    cart.forEach((item, i) => {
        msg += `${i+1}. ${item.name}%0A`;
        msg += `   Qty: ${item.quantity} × KES ${item.price.toLocaleString()} = KES ${(item.quantity * item.price).toLocaleString()}%0A%0A`;
    });
    const total = cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    msg += `*💰 TOTAL: KES ${total.toLocaleString()}*%0A%0A`;
    
    msg += '*📍 DELIVERY ADDRESS:*%0A';
    msg += `*City/Town:* ${finalCity}%0A`;
    msg += `*Specific Location:* ${specificLocation}%0A%0A`;
    
    msg += `_Please confirm my order and provide delivery date and time._`;
    
    // Open WhatsApp
    window.open(`https://wa.me/254722388314?text=${msg}`, '_blank');
    
    // Close modal
    closeCheckoutModal();
    
    // Close cart sidebar
    document.getElementById('cartSidebar').classList.remove('open');
    
    // Ask to clear cart
    setTimeout(() => {
        if (confirm('Order sent! Would you like to clear your cart?')) {
            cart = [];
            updateCart();
        }
    }, 1000);
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    const modal = document.getElementById('checkoutModal');
    if (e.target === modal) {
        closeCheckoutModal();
    }
});

function showNotification(msg) {
    const n = document.createElement('div');
    n.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: linear-gradient(135deg, #10B981, #059669);
        color: white;
        padding: 1rem 2rem;
        border-radius: 12px;
        z-index: 10000;
        font-weight: 600;
        box-shadow: 0 8px 24px rgba(16, 185, 129, 0.4);
        animation: slideInRight 0.3s ease-out;
    `;
    n.textContent = msg;
    document.body.appendChild(n);
    setTimeout(() => {
        n.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => n.remove(), 300);
    }, 2000);
}
