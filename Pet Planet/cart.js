// Base de datos de productos (debe coincidir con script.js)
const products = [
    {
        id: 1,
        name: 'Alimento Premium para Perros Adultos',
        description: 'Alimento balanceado con ingredientes naturales, rico en proteínas y vitaminas para perros adultos',
        price: 450,
        originalPrice: 520,
        category: 'alimentos',
        image: '🍖',
        isOnSale: true,
        discount: 15,
        stock: 15
    },
    {
        id: 2,
        name: 'Juguete Interactivo para Gatos',
        description: 'Juguete con plumas y sonido para estimulación mental, perfecto para gatos activos',
        price: 189,
        category: 'juguetes',
        image: '🐟',
        isOnSale: false,
        stock: 25
    },
    {
        id: 3,
        name: 'Shampoo Hidratante para Mascotas',
        description: 'Shampoo con aloe vera para piel sensible, libre de químicos agresivos',
        price: 120,
        originalPrice: 135,
        category: 'higiene',
        image: '🧴',
        isOnSale: true,
        discount: 10,
        stock: 30
    },
    {
        id: 4,
        name: 'Snacks Dentales para Perros',
        description: 'Snacks que ayudan a la limpieza dental y frescura del aliento de tu perro',
        price: 85,
        category: 'alimentos',
        image: '🦴',
        isOnSale: false,
        stock: 40
    },
    {
        id: 5,
        name: 'Rascador para Gatos de 3 Niveles',
        description: 'Rascador vertical con plataformas para descanso y juego, cubierto de sisal natural',
        price: 650,
        originalPrice: 750,
        category: 'juguetes',
        image: '🏠',
        isOnSale: true,
        discount: 15,
        stock: 12
    },
    {
        id: 6,
        name: 'Cepillo Deslanador Profesional',
        description: 'Cepillo especial para eliminar pelo suelto, ideal para perros y gatos de pelo largo',
        price: 180,
        category: 'higiene',
        image: '🪮',
        isOnSale: false,
        stock: 20
    },
    {
        id: 7,
        name: 'Alimento Húmedo para Gatos',
        description: 'Comida húmeda con salmón y atún, rica en omega 3 para piel y pelo saludable',
        price: 35,
        category: 'alimentos',
        image: '🐠',
        isOnSale: true,
        discount: 20,
        originalPrice: 44,
        stock: 50
    },
    {
        id: 8,
        name: 'Cama Ortopédica para Mascotas',
        description: 'Cama ergonómica con memoria viscoelástica, ideal para mascotas mayores o con problemas articulares',
        price: 890,
        originalPrice: 1100,
        category: 'higiene',
        image: '🛏️',
        isOnSale: true,
        discount: 20,
        stock: 8
    },
    {
        id: 9,
        name: 'Pelota con Sonido para Perros',
        description: 'Pelota interactiva que emite sonidos al moverse, perfecta para ejercicio y diversión',
        price: 75,
        category: 'juguetes',
        image: '🎾',
        isOnSale: false,
        stock: 35
    },
    {
        id: 10,
        name: 'Kit de Aseo Completo',
        description: 'Incluye cepillo, peine, cortaúñas y guante de baño para cuidado completo de tu mascota',
        price: 320,
        category: 'higiene',
        image: '🧽',
        isOnSale: true,
        discount: 15,
        originalPrice: 375,
        stock: 18
    },
    {
        id: 11,
        name: 'Premios de Pollo Deshidratado',
        description: 'Snacks 100% naturales de pollo, sin conservantes artificiales, alto en proteína',
        price: 95,
        category: 'alimentos',
        image: '🍗',
        isOnSale: false,
        stock: 45
    },
    {
        id: 12,
        name: 'Túnel de Juego para Gatos',
        description: 'Túnel plegable con juguete colgante, estimula el instinto de caza y ejercicio',
        price: 420,
        category: 'juguetes',
        image: '🌀',
        isOnSale: true,
        discount: 10,
        originalPrice: 465,
        stock: 15
    }
];

// Cupones de descuento
const coupons = {
    'PETPLANET10': 10,
    'BIENVENIDO15': 15,
    'MASCOTA20': 20,
    'PRIMERACOMPRA25': 25
};

// Estado de la aplicación
let cart = JSON.parse(localStorage.getItem('petplanet-cart')) || [];
let appliedCoupon = null;
let discountAmount = 0;

// Elementos del DOM
const cartItemsList = document.getElementById('cart-items-list');
const emptyCartMessage = document.getElementById('empty-cart-message');
const itemsCount = document.getElementById('items-count');
const cartCount = document.querySelector('.cart-count');
const subtotalPrice = document.getElementById('subtotal-price');
const shippingPrice = document.getElementById('shipping-price');
const discountPrice = document.getElementById('discount-price');
const totalPrice = document.getElementById('total-price');
const shippingMessage = document.getElementById('shipping-message');
const missingAmount = document.getElementById('missing-amount');
const checkoutBtn = document.getElementById('checkout-btn');
const continueShoppingBtn = document.getElementById('continue-shopping-btn');
const clearCartBtn = document.getElementById('clear-cart-btn');
const couponCodeInput = document.getElementById('coupon-code');
const applyCouponBtn = document.getElementById('apply-coupon-btn');
const couponMessage = document.getElementById('coupon-message');
const recommendedGrid = document.getElementById('recommended-grid');

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    loadCart();
    renderCartItems();
    updateCartSummary();
    renderRecommendedProducts();
    setupEventListeners();
});

// Cargar carrito desde localStorage
function loadCart() {
    const savedCart = localStorage.getItem('petplanet-cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
}

// Configurar event listeners
function setupEventListeners() {
    // Botones principales
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', checkout);
    }
    
    if (continueShoppingBtn) {
        continueShoppingBtn.addEventListener('click', continueShopping);
    }
    
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', clearCart);
    }
    
    // Cupón de descuento
    if (applyCouponBtn) {
        applyCouponBtn.addEventListener('click', applyCoupon);
    }
    
    if (couponCodeInput) {
        couponCodeInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                applyCoupon();
            }
        });
    }
    
    // Botón de usuario
    const userBtn = document.getElementById('user-btn');
    if (userBtn) {
        userBtn.addEventListener('click', function() {
            alert('👤 Funcionalidad de usuario en desarrollo. Próximamente podrás crear tu cuenta y gestionar tus pedidos.');
        });
    }
}

// Renderizar items del carrito
function renderCartItems() {
    if (!cartItemsList) return;
    
    cartItemsList.innerHTML = '';
    
    if (cart.length === 0) {
        if (emptyCartMessage) {
            emptyCartMessage.classList.add('show');
        }
        if (cartItemsList) {
            cartItemsList.style.display = 'none';
        }
        return;
    }
    
    if (emptyCartMessage) {
        emptyCartMessage.classList.remove('show');
    }
    if (cartItemsList) {
        cartItemsList.style.display = 'block';
    }
    
    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (!product) return;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item-card';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <div class="image-placeholder">${product.image}</div>
            </div>
            <div class="cart-item-details">
                <div>
                    <h3 class="cart-item-name">${product.name}</h3>
                    <div class="cart-item-category">${getCategoryName(product.category)}</div>
                    <div class="cart-item-price">$${product.price}</div>
                    ${item.quantity > product.stock ? '<div class="stock-warning">⚠️ Stock limitado</div>' : ''}
                </div>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-controls">
                    <button class="quantity-btn minus-btn" data-product-id="${product.id}">−</button>
                    <span class="quantity-display">${item.quantity}</span>
                    <button class="quantity-btn plus-btn" data-product-id="${product.id}">+</button>
                </div>
                <div class="cart-item-total">$${product.price * item.quantity}</div>
                <button class="remove-item" data-product-id="${product.id}">🗑️ Eliminar</button>
            </div>
        `;
        
        // Event listeners para los botones
        const minusBtn = cartItem.querySelector('.minus-btn');
        const plusBtn = cartItem.querySelector('.plus-btn');
        const removeBtn = cartItem.querySelector('.remove-item');
        
        minusBtn.addEventListener('click', () => updateQuantity(product.id, -1));
        plusBtn.addEventListener('click', () => updateQuantity(product.id, 1));
        removeBtn.addEventListener('click', () => removeFromCart(product.id));
        
        cartItemsList.appendChild(cartItem);
    });
}

// Actualizar cantidad de un producto
function updateQuantity(productId, change) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    if (itemIndex === -1) return;
    
    const product = products.find(p => p.id === productId);
    const newQuantity = cart[itemIndex].quantity + change;
    
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }
    
    if (newQuantity > product.stock) {
        alert(`Lo sentimos, solo tenemos ${product.stock} unidades disponibles de ${product.name}`);
        return;
    }
    
    cart[itemIndex].quantity = newQuantity;
    saveCart();
    renderCartItems();
    updateCartSummary();
}

// Remover producto del carrito
function removeFromCart(productId) {
    if (confirm('¿Estás seguro de que quieres eliminar este producto del carrito?')) {
        cart = cart.filter(item => item.id !== productId);
        saveCart();
        renderCartItems();
        updateCartSummary();
        updateCartCount();
    }
}

// Vaciar carrito
function clearCart() {
    if (cart.length === 0) {
        alert('El carrito ya está vacío');
        return;
    }
    
    if (confirm('¿Estás seguro de que quieres vaciar todo el carrito?')) {
        cart = [];
        appliedCoupon = null;
        discountAmount = 0;
        saveCart();
        renderCartItems();
        updateCartSummary();
        updateCartCount();
        if (couponMessage) {
            couponMessage.textContent = '';
        }
        if (couponCodeInput) {
            couponCodeInput.value = '';
        }
    }
}

// Actualizar resumen del pedido
function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => {
        const product = products.find(p => p.id === item.id);
        return sum + (product.price * item.quantity);
    }, 0);
    
    const shipping = subtotal >= 500 ? 0 : 50;
    const total = subtotal + shipping - discountAmount;
    
    // Actualizar DOM
    if (subtotalPrice) subtotalPrice.textContent = `$${subtotal}`;
    if (shippingPrice) shippingPrice.textContent = shipping === 0 ? 'GRATIS' : `$${shipping}`;
    if (discountPrice) discountPrice.textContent = `-$${discountAmount}`;
    if (totalPrice) totalPrice.textContent = `$${total}`;
    
    // Actualizar contador de items
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (itemsCount) itemsCount.textContent = `${totalItems} producto${totalItems !== 1 ? 's' : ''}`;
    
    // Actualizar mensaje de envío gratis
    if (shippingMessage) {
        if (subtotal >= 500) {
            shippingMessage.innerHTML = '<span class="free-shipping">🎉 ¡Envío GRATIS!</span><span>Tu pedido califica para envío gratis</span>';
        } else {
            const missing = 500 - subtotal;
            if (missingAmount) missingAmount.textContent = missing;
            shippingMessage.innerHTML = `<span>Agrega $${missing} más para envío gratis</span>`;
        }
    }
    
    // Mostrar/ocultar elementos de descuento
    if (discountPrice && discountPrice.parentElement) {
        discountPrice.parentElement.style.display = discountAmount > 0 ? 'flex' : 'none';
    }
}

// Aplicar cupón de descuento
function applyCoupon() {
    if (!couponCodeInput || !couponMessage) return;
    
    const code = couponCodeInput.value.trim().toUpperCase();
    
    if (!code) {
        couponMessage.textContent = 'Por favor ingresa un código de cupón';
        couponMessage.className = 'coupon-message error';
        return;
    }
    
    if (appliedCoupon === code) {
        couponMessage.textContent = 'Este cupón ya está aplicado';
        couponMessage.className = 'coupon-message error';
        return;
    }
    
    if (coupons[code]) {
        const discount = coupons[code];
        const subtotal = cart.reduce((sum, item) => {
            const product = products.find(p => p.id === item.id);
            return sum + (product.price * item.quantity);
        }, 0);
        
        discountAmount = Math.floor(subtotal * (discount / 100));
        appliedCoupon = code;
        
        couponMessage.textContent = `✅ Cupón aplicado: ${discount}% de descuento ($${discountAmount})`;
        couponMessage.className = 'coupon-message success';
        
        updateCartSummary();
    } else {
        couponMessage.textContent = '❌ Código de cupón inválido o expirado';
        couponMessage.className = 'coupon-message error';
    }
}

// Proceder al pago
function checkout() {
    if (cart.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }
    
    const subtotal = cart.reduce((sum, item) => {
        const product = products.find(p => p.id === item.id);
        return sum + (product.price * item.quantity);
    }, 0);
    
    const shipping = subtotal >= 500 ? 0 : 50;
    const total = subtotal + shipping - discountAmount;
    
    const orderSummary = cart.map(item => {
        const product = products.find(p => p.id === item.id);
        return `• ${item.quantity}x ${product.name} - $${product.price * item.quantity}`;
    }).join('\n');
    
    const message = `🛒 RESUMEN DE COMPRA:\n\n${orderSummary}\n\n📦 Envío: $${shipping}\n🎫 Descuento: -$${discountAmount}\n💰 Total: $${total}\n\n¿Deseas proceder con el pago?`;
    
    if (confirm(message)) {
        // Simular proceso de pago exitoso
        alert('¡Gracias por tu compra! Serás redirigido al proceso de pago.\n\nMétodos de pago aceptados:\n• Tarjetas de crédito/débito\n• PayPal\n• Transferencia bancaria');
        
        // Limpiar carrito después de compra exitosa
        cart = [];
        appliedCoupon = null;
        discountAmount = 0;
        saveCart();
        renderCartItems();
        updateCartSummary();
        updateCartCount();
        
        // Mostrar mensaje de confirmación
        setTimeout(() => {
            alert('✅ ¡Pedido confirmado! Recibirás un correo con los detalles de tu compra y el número de seguimiento.');
        }, 1000);
    }
}

// Continuar comprando
function continueShopping() {
    window.location.href = 'index.html#productos';
}

// Renderizar productos recomendados
function renderRecommendedProducts() {
    if (!recommendedGrid) return;
    
    // Productos que no están en el carrito
    const recommendedProducts = products
        .filter(product => !cart.some(item => item.id === product.id))
        .slice(0, 4);
    
    recommendedGrid.innerHTML = '';
    
    recommendedProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'recommended-card';
        card.innerHTML = `
            <div class="recommended-image">${product.image}</div>
            <h4>${product.name}</h4>
            <div class="recommended-price">$${product.price}</div>
            <button class="btn btn-outline add-recommended-btn" data-product-id="${product.id}">
                Agregar al Carrito
            </button>
        `;
        
        const addBtn = card.querySelector('.add-recommended-btn');
        addBtn.addEventListener('click', () => addToCart(product.id, 1));
        
        recommendedGrid.appendChild(card);
    });
}

// Agregar producto al carrito (desde productos recomendados)
function addToCart(productId, quantity) {
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    // Verificar stock
    if (quantity > product.stock) {
        alert(`Lo sentimos, solo tenemos ${product.stock} unidades disponibles de ${product.name}`);
        return;
    }
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        // Verificar que no exceda el stock al actualizar
        if (existingItem.quantity + quantity > product.stock) {
            alert(`No puedes agregar más de ${product.stock} unidades de ${product.name}`);
            return;
        }
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: productId,
            quantity: quantity
        });
    }
    
    saveCart();
    renderCartItems();
    updateCartSummary();
    updateCartCount();
    renderRecommendedProducts();
    
    // Mostrar notificación
    showAddToCartMessage(product.name, quantity);
}

// Mostrar notificación de producto agregado
function showAddToCartMessage(productName, quantity) {
    const notification = document.createElement('div');
    notification.className = 'add-to-cart-notification';
    notification.innerHTML = `
        <span>✅ Agregaste ${quantity} ${productName} al carrito</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--success);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: var(--border-radius);
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1001;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Funciones auxiliares
function getCategoryName(category) {
    const categories = {
        'alimentos': 'Alimentos',
        'juguetes': 'Juguetes',
        'higiene': 'Higiene'
    };
    return categories[category] || category;
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = totalItems;
    }
}

function saveCart() {
    localStorage.setItem('petplanet-cart', JSON.stringify(cart));
}

// Añadir estilos de animación
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);