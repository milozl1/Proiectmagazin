// Application logic for the online store

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    loadCart();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Add product form
    const addProductForm = document.getElementById('add-product-form');
    addProductForm.addEventListener('submit', handleAddProduct);

    // Show database structure button
    const showDbBtn = document.getElementById('show-db-btn');
    showDbBtn.addEventListener('click', showDatabaseStructure);

    // Checkout button
    const checkoutBtn = document.getElementById('checkout-btn');
    checkoutBtn.addEventListener('submit', handleCheckout);
}

// Load and display products
function loadProducts() {
    const products = db.getTable(db.tables.products);
    const productsGrid = document.getElementById('products-grid');
    
    productsGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Create product card element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <h3>${product.name}</h3>
        <p class="category">Categorie: ${product.category}</p>
        <p class="description">${product.description || 'Fără descriere'}</p>
        <p class="price">${product.price.toFixed(2)} RON</p>
        <p class="stock">Stoc: ${product.stock} bucăți</p>
        <button class="btn btn-primary" onclick="addToCart(${product.id})">
            Adaugă în coș
        </button>
    `;
    return card;
}

// Add product to cart
function addToCart(productId) {
    const product = db.getById(db.tables.products, productId);
    
    if (!product || product.stock === 0) {
        alert('Produsul nu este disponibil în stoc!');
        return;
    }
    
    const cart = db.getTable(db.tables.cart);
    const existingItem = cart.find(item => item.product_id === productId);
    
    if (existingItem) {
        // Update quantity
        db.update(db.tables.cart, existingItem.id, {
            quantity: existingItem.quantity + 1
        });
    } else {
        // Add new item
        db.insert(db.tables.cart, {
            product_id: productId,
            quantity: 1
        });
    }
    
    // Update product stock
    db.update(db.tables.products, productId, {
        stock: product.stock - 1
    });
    
    loadCart();
    loadProducts();
    alert('Produsul a fost adăugat în coș!');
}

// Load and display cart
function loadCart() {
    const cart = db.getTable(db.tables.cart);
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');
    const cartCount = document.getElementById('cart-count');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Coșul este gol</p>';
        cartTotal.innerHTML = '';
        checkoutBtn.style.display = 'none';
        cartCount.textContent = '0';
        return;
    }
    
    let total = 0;
    let totalItems = 0;
    cartItems.innerHTML = '';
    
    cart.forEach(item => {
        const product = db.getById(db.tables.products, item.product_id);
        if (product) {
            const itemTotal = product.price * item.quantity;
            total += itemTotal;
            totalItems += item.quantity;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div>
                    <strong>${product.name}</strong><br>
                    <span>${product.price.toFixed(2)} RON x ${item.quantity}</span>
                </div>
                <div>
                    <strong>${itemTotal.toFixed(2)} RON</strong>
                    <button class="btn btn-danger" onclick="removeFromCart(${item.id}, ${product.id}, ${item.quantity})" style="margin-left: 1rem;">
                        Șterge
                    </button>
                </div>
            `;
            cartItems.appendChild(cartItem);
        }
    });
    
    cartTotal.innerHTML = `Total: <strong>${total.toFixed(2)} RON</strong>`;
    checkoutBtn.style.display = 'block';
    cartCount.textContent = totalItems;
}

// Remove item from cart
function removeFromCart(cartItemId, productId, quantity) {
    // Restore stock
    const product = db.getById(db.tables.products, productId);
    if (product) {
        db.update(db.tables.products, productId, {
            stock: product.stock + quantity
        });
    }
    
    // Remove from cart
    db.delete(db.tables.cart, cartItemId);
    
    loadCart();
    loadProducts();
}

// Handle add product form submission
function handleAddProduct(e) {
    e.preventDefault();
    
    const name = document.getElementById('product-name').value;
    const price = parseFloat(document.getElementById('product-price').value);
    const category = document.getElementById('product-category').value;
    const stock = parseInt(document.getElementById('product-stock').value);
    const description = document.getElementById('product-description').value;
    
    db.insert(db.tables.products, {
        name,
        price,
        category,
        stock,
        description
    });
    
    // Reset form
    e.target.reset();
    
    // Reload products
    loadProducts();
    
    alert('Produsul a fost adăugat cu succes!');
}

// Show database structure
function showDatabaseStructure() {
    const dbStructure = document.getElementById('db-structure');
    const structure = db.getDatabaseStructure();
    
    let html = '<h3>Structura Completă a Bazei de Date</h3>';
    
    for (const [tableName, tableInfo] of Object.entries(structure)) {
        html += `
            <div class="db-table">
                <h4>Tabel: ${tableName}</h4>
                <p>${tableInfo.description}</p>
                <p><strong>Înregistrări: ${tableInfo.records}</strong></p>
                <table>
                    <thead>
                        <tr>
                            <th>Coloană</th>
                            <th>Tip</th>
                            <th>Constrângeri</th>
                            <th>Descriere</th>
                        </tr>
                    </thead>
                    <tbody>
        `;
        
        tableInfo.columns.forEach(column => {
            let constraints = [];
            if (column.primary_key) constraints.push('PRIMARY KEY');
            if (column.foreign_key) constraints.push(`FOREIGN KEY → ${column.foreign_key}`);
            if (column.nullable === false) constraints.push('NOT NULL');
            
            html += `
                <tr>
                    <td><strong>${column.name}</strong></td>
                    <td>${column.type}</td>
                    <td>${constraints.join(', ') || '-'}</td>
                    <td>${column.description}</td>
                </tr>
            `;
        });
        
        html += `
                    </tbody>
                </table>
            </div>
        `;
    }
    
    html += `
        <div style="margin-top: 2rem;">
            <h4>Relații între tabele:</h4>
            <ul>
                <li><strong>orders.user_id</strong> → <strong>users.id</strong> (Un utilizator poate avea mai multe comenzi)</li>
                <li><strong>order_items.order_id</strong> → <strong>orders.id</strong> (O comandă poate conține mai multe produse)</li>
                <li><strong>order_items.product_id</strong> → <strong>products.id</strong> (Referință la produs)</li>
                <li><strong>cart.product_id</strong> → <strong>products.id</strong> (Referință la produs în coș)</li>
            </ul>
        </div>
        
        <div style="margin-top: 2rem;">
            <button class="btn btn-danger" onclick="if(confirm('Sigur doriți să resetați baza de date?')) { db.resetDatabase(); location.reload(); }">
                Resetează Baza de Date
            </button>
        </div>
    `;
    
    dbStructure.innerHTML = html;
}

// Handle checkout
function handleCheckout() {
    const cart = db.getTable(db.tables.cart);
    
    if (cart.length === 0) {
        alert('Coșul este gol!');
        return;
    }
    
    // Calculate total
    let total = 0;
    cart.forEach(item => {
        const product = db.getById(db.tables.products, item.product_id);
        if (product) {
            total += product.price * item.quantity;
        }
    });
    
    // Create order
    const order = db.insert(db.tables.orders, {
        user_id: 1, // Default user
        total: total,
        status: 'pending',
        created_at: new Date().toISOString()
    });
    
    // Create order items
    cart.forEach(item => {
        const product = db.getById(db.tables.products, item.product_id);
        if (product) {
            db.insert(db.tables.order_items, {
                order_id: order.id,
                product_id: item.product_id,
                quantity: item.quantity,
                price: product.price
            });
        }
    });
    
    // Clear cart
    db.createTable(db.tables.cart, []);
    
    loadCart();
    alert(`Comanda #${order.id} a fost plasată cu succes!\nTotal: ${total.toFixed(2)} RON`);
}
