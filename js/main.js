// js/main.js

// 1. Protección de Ruta: Si no hay usuario, volver al login
const currentUser = localStorage.getItem('currentUser');
if (!currentUser) {
    window.location.href = 'index.html';
}

// 2. Elementos DOM
const userDisplay = document.getElementById('user-display');
const welcomeMessage = document.getElementById('welcome-message');
const btnLogout = document.getElementById('btn-logout');
const productList = document.getElementById('product-list');

// 3. Inicialización
document.addEventListener('DOMContentLoaded', () => {
    // Personalización
    userDisplay.textContent = currentUser;
    welcomeMessage.textContent = `¡Bienvenido, ${currentUser}!`;

    // Cargar productos
    fetchProducts();
});

// 4. Logout
btnLogout.addEventListener('click', () => {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
});

// 5. Consumo de API
async function fetchProducts() {
    productList.innerHTML = '<p>Cargando catálogo...</p>';

    try {
        const response = await fetch('https://fakestoreapi.com/products?limit=8');
        const products = await response.json();
        renderProducts(products);
    } catch (error) {
        productList.innerHTML = '<p style="color:red">Error al cargar productos API.</p>';
        console.error(error);
    }
}

function renderProducts(products) {
    productList.innerHTML = '';

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'card';
        card.id = `product-${product.id}`; // ID Único para Selenium

        card.innerHTML = `
            <img src="${product.image}" class="card-img-top" alt="${product.title}">
            <div class="card-body">
                <h5 class="card-title">${product.title}</h5>
                <p class="card-text">${product.description}</p>
                <p class="card-price">$${product.price}</p>
                <button class="btn" id="add-to-cart-${product.id}">Añadir al Carrito</button>
            </div>
        `;
        productList.appendChild(card);
    });
}