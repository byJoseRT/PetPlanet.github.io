// Base de datos de productos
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

// Estado de la aplicación
let cart = JSON.parse(localStorage.getItem('petplanet-cart')) || [];
let currentFilter = 'all';

// Elementos del DOM
const productsGrid = document.getElementById('products-grid');
const cartModal = document.getElementById('cart-modal');
const cartItems = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');
const cartCount = document.querySelector('.cart-count');
const cartBtn = document.getElementById('cart-btn');
const filterButtons = document.querySelectorAll('.filter-btn');
const categoryCards = document.querySelectorAll('.category-card');

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    setupEventListeners();
    updateCartCount();
});

// Configurar event listeners
function setupEventListeners() {
    // Botones de filtro
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            setActiveFilter(filter);
            filterProducts(filter);
        });
    });

    // Categorías
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            setActiveFilter(category);
            filterProducts(category);
            document.getElementById('productos').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Botones principales
    document.getElementById('view-products-btn').addEventListener('click', function() {
        document.getElementById('productos').scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('offers-btn').addEventListener('click', function() {
        setActiveFilter('ofertas');
        filterProducts('ofertas');
        document.getElementById('productos').scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('free-shipping-btn').addEventListener('click', function() {
        alert('🚚 Envío gratis aplica en compras mayores a $500 MXN. Válido en toda la República Mexicana. Tiempo de entrega: 2-5 días hábiles.');
    });

    // Carrito
    if (cartBtn) {
        cartBtn.addEventListener('click', openCart);
    }

    // Modal del carrito
    const closeModalBtn = document.querySelector('.close-modal');
    const checkoutBtn = document.getElementById('checkout-btn');

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeCart);
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', checkout);
    }

    // Cerrar modal al hacer click fuera
    window.addEventListener('click', function(event) {
        if (event.target === cartModal) {
            closeCart();
        }
    });

    // Formulario de contacto
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('¡Gracias por tu mensaje! Te contactaremos pronto.');
            this.reset();
        });
    }

    // Smooth scroll para navegación
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Botón de búsqueda
    const searchBtn = document.getElementById('search-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const searchTerm = prompt('🔍 ¿Qué producto estás buscando?');
            if (searchTerm) {
                searchProducts(searchTerm);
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

// Renderizar productos
function renderProducts(productsToRender = products) {
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';

    if (productsToRender.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-products">
                <p>No se encontraron productos en esta categoría.</p>
            </div>
        `;
        return;
    }

    productsToRender.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Crear tarjeta de producto
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        ${product.isOnSale ? `<div class="product-badge">-${product.discount}%</div>` : ''}
        <div class="product-image">
            <div class="image-placeholder">${product.image}</div>
        </div>
        <div class="product-content">
            <span class="product-category">${getCategoryName(product.category)}</span>
            <h3 class="product-title">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">
                <span class="current-price">$${product.price}</span>
                ${product.originalPrice ? `<span class="original-price">$${product.originalPrice}</span>` : ''}
            </div>
            <div class="product-stock">Disponible: ${product.stock} unidades</div>
            <div class="product-actions">
                <div class="quantity-selector">
                    <button class="quantity-btn minus-btn">−</button>
                    <span class="quantity">1</span>
                    <button class="quantity-btn plus-btn">+</button>
                </div>
                <button class="add-to-cart-btn" data-product-id="${product.id}">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
                    </svg>
                    Agregar
                </button>
            </div>
        </div>
    `;

    // Event listeners para los botones de cantidad
    const minusBtn = card.querySelector('.minus-btn');
    const plusBtn = card.querySelector('.plus-btn');
    const quantitySpan = card.querySelector('.quantity');
    const addToCartBtn = card.querySelector('.add-to-cart-btn');

    minusBtn.addEventListener('click', () => {
        let quantity = parseInt(quantitySpan.textContent);
        if (quantity > 1) {
            quantitySpan.textContent = quantity - 1;
        }
    });

    plusBtn.addEventListener('click', () => {
        let quantity = parseInt(quantitySpan.textContent);
        if (quantity < product.stock) {
            quantitySpan.textContent = quantity + 1;
        } else {
            alert('No hay suficiente stock disponible');
        }
    });

    addToCartBtn.addEventListener('click', () => {
        const quantity = parseInt(quantitySpan.textContent);
        addToCart(product.id, quantity);
        quantitySpan.textContent = 1; // Resetear cantidad
    });

    return card;
}

// Filtrar productos
function filterProducts(filter) {
    let filteredProducts = products;

    if (filter === 'alimentos') {
        filteredProducts = products.filter(p => p.category === 'alimentos');
    } else if (filter === 'juguetes') {
        filteredProducts = products.filter(p => p.category === 'juguetes');
    } else if (filter === 'higiene') {
        filteredProducts = products.filter(p => p.category === 'higiene');
    } else if (filter === 'ofertas') {
        filteredProducts = products.filter(p => p.isOnSale);
    }

    renderProducts(filteredProducts);
}

// Buscar productos
function searchProducts(searchTerm) {
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (filteredProducts.length === 0) {
        alert(`No se encontraron productos para "${searchTerm}"`);
        return;
    }

    setActiveFilter('all');
    renderProducts(filteredProducts);
    document.getElementById('productos').scrollIntoView({ behavior: 'smooth' });
}

// Establecer filtro activo
function setActiveFilter(filter) {
    currentFilter = filter;
    
    filterButtons.forEach(btn => {
        if (btn.getAttribute('data-filter') === filter) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// Obtener nombre de categoría
function getCategoryName(category) {
    const categories = {
        'alimentos': 'Alimentos',
        'juguetes': 'Juguetes',
        'higiene': 'Higiene'
    };
    return categories[category] || category;
}

// Funciones del carrito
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

    updateCartCount();
    showAddToCartMessage(product.name, quantity);
    saveCartToLocalStorage();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    saveCartToLocalStorage();
}

function updateCart() {
    updateCartCount();
    if (cartModal && cartModal.style.display === 'block') {
        renderCartItems();
    }
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = totalItems;
    }
}

function renderCartItems() {
    if (!cartItems) return;
    
    cartItems.innerHTML = '';

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Tu carrito está vacío</p>';
        if (cartTotalPrice) {
            cartTotalPrice.textContent = '0';
        }
        return;
    }

    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (!product) return;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <strong>${product.name}</strong>
                <div class="cart-item-price">$${product.price} x ${item.quantity}</div>
            </div>
            <div class="cart-item-total">
                $${product.price * item.quantity}
                <button class="remove-item-btn" data-product-id="${product.id}">🗑️</button>
            </div>
        `;

        const removeBtn = cartItem.querySelector('.remove-item-btn');
        removeBtn.addEventListener('click', () => {
            removeFromCart(product.id);
        });

        cartItems.appendChild(cartItem);
    });

    // Calcular total
    const total = cart.reduce((sum, item) => {
        const product = products.find(p => p.id === item.id);
        return sum + (product.price * item.quantity);
    }, 0);
    
    if (cartTotalPrice) {
        cartTotalPrice.textContent = total;
    }
}

function openCart() {
    if (!cartModal) return;
    
    renderCartItems();
    cartModal.style.display = 'block';
}

function closeCart() {
    if (!cartModal) return;
    cartModal.style.display = 'none';
}

function checkout() {
    if (cart.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }

    const total = cart.reduce((sum, item) => {
        const product = products.find(p => p.id === item.id);
        return sum + (product.price * item.quantity);
    }, 0);
    const shipping = total >= 500 ? 0 : 50;
    const finalTotal = total + shipping;

    const orderSummary = cart.map(item => {
        const product = products.find(p => p.id === item.id);
        return `• ${item.quantity}x ${product.name} - $${product.price * item.quantity}`;
    }).join('\n');

    const message = `🛒 RESUMEN DE COMPRA:\n\n${orderSummary}\n\n📦 Envío: $${shipping}\n💰 Total: $${finalTotal}\n\n¿Deseas proceder con el pago?`;

    if (confirm(message)) {
        alert('¡Gracias por tu compra! Serás redirigido al proceso de pago.\n\nMétodos de pago aceptados:\n• Tarjetas de crédito/débito\n• PayPal\n• Transferencia bancaria');
        
        // Simular proceso de pago
        cart = [];
        updateCart();
        closeCart();
        saveCartToLocalStorage();
        
        // Mostrar mensaje de confirmación
        setTimeout(() => {
            alert('✅ ¡Pedido confirmado! Recibirás un correo con los detalles de tu compra.');
        }, 1000);
    }
}

function showAddToCartMessage(productName, quantity) {
    // Crear notificación temporal
    const notification = document.createElement('div');
    notification.className = 'add-to-cart-notification';
    notification.innerHTML = `
        <span>✅ Agregaste ${quantity} ${productName} al carrito</span>
    `;

    document.body.appendChild(notification);

    // Remover después de 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Guardar carrito en localStorage
function saveCartToLocalStorage() {
    localStorage.setItem('petplanet-cart', JSON.stringify(cart));
}

// Añadir estilos de animación para las notificaciones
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