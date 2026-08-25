const products = [
  { id: 1, name: 'Cafe con leche', description: 'Espresso doble y leche cremosa.', price: 1800, category: 'Cafes', icon: '&#9749;' },
  { id: 2, name: 'Cappuccino', description: 'Cafe, leche y espuma suave.', price: 2100, category: 'Cafes', icon: '&#9749;' },
  { id: 3, name: 'Limonada fresca', description: 'Jugo natural, limon y menta.', price: 1900, category: 'Cafes', icon: '&#127819;' },
  { id: 4, name: 'Desayuno Urbano', description: 'Cafe con leche y dos medialunas.', price: 3400, category: 'Desayunos', icon: '&#127838;' },
  { id: 5, name: 'Tostado completo', description: 'Jamon, queso y pan dorado.', price: 3900, category: 'Desayunos', icon: '&#129386;' },
  { id: 6, name: 'Medialunas', description: 'Dos medialunas de manteca.', price: 1600, category: 'Dulce', icon: '&#129360;' },
  { id: 7, name: 'Budin de limon', description: 'Porcion casera con glasé.', price: 2200, category: 'Dulce', icon: '&#127856;' },
  { id: 8, name: 'Cookie de chocolate', description: 'Cookie grande, crocante y suave.', price: 1700, category: 'Dulce', icon: '&#127850;' }
];

let cart = JSON.parse(localStorage.getItem('cafe-urbano-cart') || '[]');
let selectedCategory = 'Todos';
const money = value => `$${value.toLocaleString('es-AR')}`;

function renderProducts() {
  const query = document.querySelector('#search').value.toLowerCase();
  const visible = products.filter(product => (selectedCategory === 'Todos' || product.category === selectedCategory) && `${product.name} ${product.description}`.toLowerCase().includes(query));
  document.querySelector('#product-grid').innerHTML = visible.length ? visible.map(product => `<article class="product-card"><div class="product-visual" aria-hidden="true">${product.icon}</div><h3>${product.name}</h3><p>${product.description}</p><div class="product-footer"><span class="price">${money(product.price)}</span><button class="add-button" data-add="${product.id}" type="button">Agregar</button></div></article>`).join('') : '<p class="empty-state">No encontramos productos con esa busqueda.</p>';
}

function renderCart() {
  const rows = cart.map(item => { const product = products.find(p => p.id === item.id); return `<div class="cart-row"><div><strong>${product.name}</strong><small>${money(product.price)} c/u</small></div><div class="quantity"><button data-minus="${product.id}" aria-label="Quitar una unidad" type="button">-</button><span>${item.quantity}</span><button data-plus="${product.id}" aria-label="Agregar una unidad" type="button">+</button></div><strong>${money(product.price * item.quantity)}</strong></div>`; }).join('');
  document.querySelector('#cart-items').innerHTML = rows || '<p class="empty-state">Todavia no agregaste productos.</p>';
  const subtotal = cart.reduce((sum, item) => sum + products.find(p => p.id === item.id).price * item.quantity, 0);
  const discount = subtotal >= 6000 ? Math.round(subtotal * .15) : 0;
  document.querySelector('#subtotal').textContent = money(subtotal); document.querySelector('#discount').textContent = `-${money(discount)}`; document.querySelector('#total').textContent = money(subtotal - discount); document.querySelector('#cart-count').textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
  localStorage.setItem('cafe-urbano-cart', JSON.stringify(cart));
}

function changeCart(id, amount) { const item = cart.find(entry => entry.id === id); if (item) item.quantity += amount; cart = cart.filter(entry => entry.quantity > 0); renderCart(); }
document.addEventListener('click', event => { const add = event.target.closest('[data-add]'); if (add) { const id = Number(add.dataset.add); const item = cart.find(entry => entry.id === id); item ? item.quantity++ : cart.push({ id, quantity: 1 }); renderCart(); document.querySelector('#pedido').scrollIntoView({ behavior: 'smooth' }); } if (event.target.dataset.plus) changeCart(Number(event.target.dataset.plus), 1); if (event.target.dataset.minus) changeCart(Number(event.target.dataset.minus), -1); });
document.querySelectorAll('.category-tab').forEach(button => button.addEventListener('click', () => { selectedCategory = button.dataset.category; document.querySelectorAll('.category-tab').forEach(tab => tab.classList.toggle('active', tab === button)); renderProducts(); }));
document.querySelector('#search').addEventListener('input', renderProducts);
document.querySelector('#clear-cart').addEventListener('click', () => { cart = []; renderCart(); });
document.querySelector('#order-form').addEventListener('submit', event => { event.preventDefault(); if (!cart.length) { alert('Agrega al menos un producto para confirmar.'); return; } const orderNumber = Math.floor(100 + Math.random() * 900); document.querySelector('#order-status').hidden = false; document.querySelector('#order-status').innerHTML = `<strong>Pedido #${orderNumber} recibido</strong><br>Gracias, ${document.querySelector('#customer-name').value}. Tu pedido esta siendo preparado.`; cart = []; renderCart(); event.target.reset(); });
renderProducts(); renderCart();
