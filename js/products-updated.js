// Products Database - ALL 36 PRODUCTS WITH PROPER IMAGE MATCHING
const products = [
    // WOUND CARE (12 products)
    {
        id: 1, 
        name: "3M Tegaderm Hydrocolloid Dressing 10x10cm", 
        category: "wound",
        image: "../assets/img/products/3M Tegaderm Hydrocolloid Dressing.png",
        description: "Advanced hydrocolloid dressing for wound healing"
    },
    {
        id: 2, 
        name: "Coloplast Biatain Silicone Foam 15x15cm", 
        category: "wound",
        image: "../assets/img/products/Coloplast Biatain Silicone Foam.png",
        description: "Superior absorbency silicone foam dressing"
    },
    {
        id: 3, 
        name: "Molnlycke Mepilex Ag Antimicrobial 10x10cm", 
        category: "wound",
        image: "../assets/img/products/Molnlycke Mepilex Ag Antimicrobial.png",
        description: "Antimicrobial silver foam dressing"
    },
    {
        id: 4, 
        name: "ConvaTec Aquacel Ag+ Extra 10x10cm", 
        category: "wound",
        image: "../assets/img/products/ConvaTec Aquacel Ag+ Extra .png",
        description: "Extra strength antimicrobial hydrofiber dressing"
    },
    {
        id: 5, 
        name: "Smith+Nephew Algisite M Calcium Alginate 10x10cm", 
        category: "wound",
        image: "../assets/img/products/Smith+Nephew Algisite M Calcium Alginate .png",
        description: "Calcium alginate dressing for moderate to heavy exudate"
    },
    {
        id: 6, 
        name: "3M Tegaderm Transparent Film 10x12cm (Box of 10)", 
        category: "wound",
        image: "../assets/img/products/3M Tegaderm Transparent Film .png",
        description: "Waterproof transparent film dressing"
    },
    {
        id: 7, 
        name: "Smith+Nephew PICO 7 NPWT Dressing Kit", 
        category: "wound",
        image: "../assets/img/products/Smith+Nephew PICO 7 NPWT Dressing Kit.png",
        description: "Negative pressure wound therapy system"
    },
    {
        id: 8, 
        name: "Coloplast SeaSorb Soft Alginate 10x10cm", 
        category: "wound",
        image: "../assets/img/products/Coloplast SeaSorb Soft Alginate.png",
        description: "Soft alginate dressing for cavity wounds"
    },
    {
        id: 9, 
        name: "Medihoney Antibacterial Wound Gel 20g", 
        category: "wound",
        image: "../assets/img/products/Medihoney Antibacterial Wound Gel.png",
        description: "Medical grade honey wound gel"
    },
    {
        id: 10, 
        name: "ConvaTec DuoDERM CGF Border 10x10cm", 
        category: "wound",
        image: "../assets/img/products/ConvaTec DuoDERM CGF Border.png",
        description: "Hydrocolloid border dressing"
    },
    {
        id: 11, 
        name: "Hartmann Zetuvit Plus Silicone Border 15x15cm", 
        category: "wound",
        image: "../assets/img/products/Hartmann Zetuvit Plus Silicone Border.png",
        description: "Super absorbent silicone border dressing"
    },
    {
        id: 12, 
        name: "3M Cavilon No-Sting Barrier Film (Box of 30)", 
        category: "wound",
        image: "../assets/img/products/3M Cavilon No-Sting Barrier Film.png",
        description: "Alcohol-free barrier film applicators"
    },
    
    // OSTOMY CARE (12 products)
    {
        id: 13, 
        name: "Welland Medical Aurum 2 Mini 45mm Drainable Pouch (Box of 10)", 
        category: "ostomy",
        image: "../assets/img/products/Welland_Medical_Aurum_2_Mini_45mm_Drainable_Pouch__Beige__.jpg",
        description: "Mini drainable pouch with 45mm flange - beige"
    },
    {
        id: 14, 
        name: "Coloplast SenSura Mio Convex Flip Drainable (Box of 10)", 
        category: "ostomy",
        image: "../assets/img/products/Coloplast SenSura Mio Convex Flip Drainable.png",
        description: "Convex drainable pouch with flip closure"
    },
    {
        id: 15, 
        name: "ConvaTec Esteem+ One-Piece Closed (Box of 30)", 
        category: "ostomy",
        image: "../assets/img/products/ConvaTec Esteem+ One-Piece Closed .png",
        description: "One-piece closed ostomy pouch"
    },
    {
        id: 16, 
        name: "Welland Medical Urostomy Bags (Box of 10)", 
        category: "ostomy",
        image: "../assets/img/products/welland_Urostomy_Bags_2.jpg",
        description: "Two-piece urostomy collection system"
    },
    {
        id: 17, 
        name: "Coloplast Brava Elastic Barrier Strips (Box of 20)", 
        category: "ostomy",
        image: "../assets/img/products/Coloplast Brava Elastic Barrier Strips .png",
        description: "Elastic barrier strips for extra security"
    },
    {
        id: 18, 
        name: "Welland Medical Stoma Powder 25g (Contains Aloe Vera)", 
        category: "ostomy",
        image: "../assets/img/products/Welland_Medical__Stoma_powder__25g_bottle__Contains_Aloe_Vera.png",
        description: "Protective stoma powder with aloe vera for skin care"
    },
    {
        id: 19, 
        name: "ConvaTec Eakin Cohesive Sealing Paste 60g", 
        category: "ostomy",
        image: "../assets/img/products/ConvaTec Eakin Cohesive Sealing Paste .png",
        description: "Cohesive ostomy paste for sealing"
    },
    {
        id: 20, 
        name: "Coloplast Brava Adhesive Remover Spray 50ml", 
        category: "ostomy",
        image: "../assets/img/products/Coloplast Brava Adhesive Remover Spray.png",
        description: "Gentle adhesive remover spray"
    },
    {
        id: 21, 
        name: "Stoma Support Belt (Adjustable)", 
        category: "ostomy",
        image: "../assets/img/products/stoma_belt.jpg",
        description: "Comfortable adjustable belt for stoma pouch support"
    },
    {
        id: 22, 
        name: "ConvaTec Natura Stomahesive Powder 25g", 
        category: "ostomy",
        image: "../assets/img/products/ConvaTec Natura Stomahesive Powder .png",
        description: "Protective stoma powder"
    },
    {
        id: 23, 
        name: "OSTUPMENT Stoma Care Accessories Kit", 
        category: "ostomy",
        image: "../assets/img/products/OSTUPMENT_Stoma_accessories.jpg",
        description: "Complete stoma care accessories kit"
    },
    {
        id: 24, 
        name: "Hollister m9 Odor Eliminator Drops 8oz", 
        category: "ostomy",
        image: "../assets/img/products/Hollister m9 Odor Eliminator Drops 8oz.png",
        description: "Effective pouch deodorizer drops"
    },
    
    // CONTINENCE CARE (12 products)
    {
        id: 25, 
        name: "Coloplast SpeediCath Compact Set Male (30pcs)", 
        category: "continence",
        image: "../assets/img/products/Coloplast SpeediCath Compact Set Male.png",
        description: "Compact hydrophilic male catheter"
    },
    {
        id: 26, 
        name: "ConvaTec GentleCath Glide Female (30pcs)", 
        category: "continence",
        image: "../assets/img/products/ConvaTec GentleCath Glide Female .png",
        description: "Hydrophilic female catheter"
    },
    {
        id: 27, 
        name: "ConvaTec GentleCath Glide Male (30pcs)", 
        category: "continence",
        image: "../assets/img/products/ConvaTec GentleCath Glide Female .png",
        description: "Hydrophilic male intermittent catheter"
    },
    {
        id: 28, 
        name: "BD PureWick Female External Catheter (Box of 12)", 
        category: "continence",
        image: "../assets/img/products/BD PureWick Female External Catheter.png",
        description: "Non-invasive female external catheter"
    },
    {
        id: 29, 
        name: "TENA ProSkin Protective Underwear Large (20pcs)", 
        category: "continence",
        image: "../assets/img/products/TENA ProSkin Protective Underwear Large.png",
        description: "Protective incontinence underwear"
    },
    {
        id: 30, 
        name: "Attends Adult Incontinence Liner Moderate to Heavy (16.5 inch)", 
        category: "continence",
        image: "../assets/img/products/Attends_Adult_Incontinence_Liner__Moderate_to_Heavy_Absorbent__16_5.jpg",
        description: "Moderate to heavy absorbent incontinence liner"
    },
    {
        id: 31, 
        name: "Bard Lubricath Foley Catheter 2-Way 16Fr (Box of 10)", 
        category: "continence",
        image: "../assets/img/products/Bard Lubricath Foley Catheter 2-Way 16Fr.png",
        description: "Hydrogel-coated Foley catheter"
    },
    {
        id: 32, 
        name: "Coloplast Conveen Security+ Leg Bag 600ml (10pcs)", 
        category: "continence",
        image: "../assets/img/products/Coloplast Conveen Security+ Leg Bag.png",
        description: "Secure leg drainage bag"
    },
    {
        id: 33, 
        name: "3M Cavilon Durable Barrier Cream 92g", 
        category: "continence",
        image: "../assets/img/products/3M Cavilon Durable Barrier Cream .png",
        description: "Long-lasting moisture barrier cream"
    },
    {
        id: 34, 
        name: "Attends Dri-Sorb Underpads 23x36 (Box of 25)", 
        category: "continence",
        image: "../assets/img/products/Attends Dri-Sorb Underpads.png",
        description: "Disposable absorbent underpads"
    },
    {
        id: 35, 
        name: "TENA Men Maximum Absorbent Guard (20pcs)", 
        category: "continence",
        image: "../assets/img/products/tena_men_maximum_guard.jpg",
        description: "Maximum absorbency incontinence guards for men"
    },
    {
        id: 36, 
        name: "Sage Comfort Shield Barrier Wipes (Box of 48)", 
        category: "continence",
        image: "../assets/img/products/Sage Comfort Shield Barrier Wipes.png",
        description: "3-in-1 cleansing and barrier wipes"
    }
];

let cart = JSON.parse(localStorage.getItem('eskin_cart')) || [];

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderCart();
    updateCartBadge();
    setupSearch();
    
    // Add scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    setTimeout(() => {
        document.querySelectorAll('.product-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });
    }, 100);
});

function setupSearch() {
    const searchInput = document.getElementById('productSearch');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const activeFilter = document.querySelector('.filter-btn.active').dataset.category;
            renderProducts(activeFilter, query);
        });
    }
}

function renderProducts(filter = 'all', searchQuery = '') {
    const container = document.getElementById('productsContainer');
    if (!container) return;
    
    let filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
    
    // Apply search filter if there's a query
    if (searchQuery) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchQuery) || 
            p.description.toLowerCase().includes(searchQuery) ||
            p.category.toLowerCase().includes(searchQuery)
        );
    }
    
    if (filtered.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--neutral-600);">
                <h3 style="font-size: 1.5rem; margin-bottom: 1rem;">No products found</h3>
                <p>Try adjusting your search or filter selection</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = filtered.map(p => `
        <div class="product-card" style="opacity:0;transform:translateY(20px)">
            <div class="product-image">
                <img src="${p.image}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/400x300/2DD4BF/FFFFFF?text=${encodeURIComponent(p.name)}'">
            </div>
            <div class="product-info">
                <span class="product-category-tag">${p.category.toUpperCase()}</span>
                <h3 class="product-name">${p.name}</h3>
                <p class="product-description">${p.description}</p>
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
        const searchQuery = document.getElementById('productSearch')?.value.toLowerCase() || '';
        renderProducts(btn.dataset.category, searchQuery);
    });
});

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            image: product.image,
            quantity: 1
        });
    }
    
    updateCart();
    showNotification(`✓ ${product.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function updateQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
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
            </div>
        `;
        document.getElementById('cartTotal').textContent = 'KES 0';
        return;
    }
    
    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image" onerror="this.src='https://via.placeholder.com/80x80/2DD4BF/FFFFFF?text=Product'">
            <div class="cart-item-details">
                <h4 class="cart-item-name">${item.name}</h4>
                <div class="cart-item-quantity">
                    <button onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">×</button>
        </div>
    `).join('');
}

function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    if (badge) {
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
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
    
    summaryContainer.innerHTML = cart.map(item => `
        <div class="summary-item">
            <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/60x60/2DD4BF/FFFFFF?text=Product'">
            <div class="summary-details">
                <div class="summary-name">${item.name}</div>
                <div class="summary-qty">Quantity: ${item.quantity}</div>
            </div>
        </div>
    `).join('');
    
    document.getElementById('modalTotal').textContent = `${cart.reduce((sum, i) => sum + i.quantity, 0)} items`;
    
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
        msg += `   Quantity: ${item.quantity}%0A%0A`;
    });
    
    msg += '*📍 DELIVERY ADDRESS:*%0A';
    msg += `*City/Town:* ${finalCity}%0A`;
    msg += `*Specific Location:* ${specificLocation}%0A%0A`;
    
    msg += `_Please confirm my order and provide pricing, delivery date and time._`;
    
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
