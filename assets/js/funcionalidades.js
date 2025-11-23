// Base de datos de productos
const products = [
    {
        id: 1,
        name: "Laptop Pro",
        price: 999,
        icon: "💻",
        description: "Laptop de alta gama con procesador Intel i7, 16GB RAM, SSD 512GB. Perfecta para trabajo profesional, diseño gráfico y gaming. Incluye pantalla Full HD de 15.6 pulgadas y teclado retroiluminado."
    },
    {
        id: 2,
        name: "Smartphone X",
        price: 699,
        icon: "📱",
        description: "Smartphone de última generación con cámara de 108MP, pantalla AMOLED de 6.7 pulgadas, 5G, batería de 5000mAh. Sistema operativo actualizable y resistente al agua IP68."
    },
    {
        id: 3,
        name: "Tablet Plus",
        price: 449,
        icon: "📲",
        description: "Tablet premium con pantalla de 11 pulgadas, procesador octa-core, 128GB de almacenamiento. Ideal para streaming, lectura y productividad. Incluye stylus magnético."
    },
    {
        id: 4,
        name: "Auriculares Pro",
        price: 199,
        icon: "🎧",
        description: "Auriculares inalámbricos con cancelación de ruido activa, audio Hi-Fi, 30 horas de batería. Bluetooth 5.0 y micrófono integrado para llamadas. Estuche de carga incluido."
    },
    {
        id: 5,
        name: "Smartwatch",
        price: 299,
        icon: "⌚",
        description: "Reloj inteligente con monitoreo de salud 24/7, GPS integrado, resistente al agua 5ATM. Más de 100 modos deportivos y batería de 14 días. Compatible con iOS y Android."
    },
    {
        id: 6,
        name: "Cámara Digital",
        price: 849,
        icon: "📷",
        description: "Cámara mirrorless profesional de 24MP, grabación 4K a 60fps, estabilización en 5 ejes. Pantalla táctil abatible y conectividad Wi-Fi. Ideal para fotografía y video profesional."
    }
];

let cart = [];
let selectedProduct = null;

// Renderizar productos
function renderProducts() {
    const container = document.getElementById('productsContainer');
    container.innerHTML = products.map(product => `
        <div class="product-card" onclick="showProductDetails(${product.id})">
            <div class="product-image">${product.icon}</div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">$${product.price}</p>
                <button class="btn" onclick="addToCart(${product.id}, event)">Agregar al Carrito</button>
            </div>
        </div>
    `).join('');
}

// Mostrar detalles del producto
function showProductDetails(id) {
    selectedProduct = products.find(p => p.id === id);
    document.getElementById('modalTitle').textContent = selectedProduct.name;
    document.getElementById('modalImage').textContent = selectedProduct.icon;
    document.getElementById('modalDescription').textContent = selectedProduct.description;
    document.getElementById('modalPrice').textContent = selectedProduct.price;
    document.getElementById('productModal').style.display = 'flex';
}

function closeProductModal() {
    document.getElementById('productModal').style.display = 'none';
}

function addToCartFromModal() {
    if (selectedProduct) {
        addToCart(selectedProduct.id);
        closeProductModal();
    }
}

// Agregar al carrito
function addToCart(productId, event) {
    if (event) {
        event.stopPropagation();
    }
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }
    
    updateCart();
}

// Actualizar carrito
function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <strong>${item.name}</strong>
                    <p>$${item.price} x ${item.quantity}</p>
                </div>
                <button class="btn" style="width: auto; padding: 0.5rem;" onclick="removeFromCart(${item.id})">Eliminar</button>
            </div>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total;
}

// Remover del carrito
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Toggle carrito
function toggleCart() {
    const modal = document.getElementById('cartModal');
    modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
}

// Finalizar compra
function checkout() {
    if (cart.length === 0) {
        alert('El carrito está vacío');
        return;
    }
    alert('¡Gracias por tu compra! Total: $' + cart.reduce((sum, item) => sum + (item.price * item.quantity), 0));
    cart = [];
    updateCart();
    toggleCart();
}

// Cerrar modal al hacer clic fuera
window.onclick = function(event) {
    const cartModal = document.getElementById('cartModal');
    const productModal = document.getElementById('productModal');
    if (event.target === cartModal) {
        toggleCart();
    }
    if (event.target === productModal) {
        closeProductModal();
    }
}

// Inicializar
renderProducts();
```


```
