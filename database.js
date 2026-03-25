// Database Structure for Online Store
// This simulates a complete database structure using localStorage

class Database {
    constructor() {
        this.tables = {
            products: 'products',
            users: 'users',
            orders: 'orders',
            order_items: 'order_items',
            categories: 'categories',
            cart: 'cart'
        };
        this.initializeDatabase();
    }

    // Initialize database with schema
    initializeDatabase() {
        // Check if database is already initialized
        if (!localStorage.getItem('db_initialized')) {
            // Create initial data
            this.createTable(this.tables.products, [
                {
                    id: 1,
                    name: 'Laptop Dell Inspiron',
                    price: 2499.99,
                    category: 'Electronice',
                    stock: 15,
                    description: 'Laptop performant pentru lucru și divertisment'
                },
                {
                    id: 2,
                    name: 'Mouse Gaming RGB',
                    price: 149.99,
                    category: 'Accesorii',
                    stock: 50,
                    description: 'Mouse cu iluminare RGB și DPI reglabil'
                },
                {
                    id: 3,
                    name: 'Tastatură Mecanică',
                    price: 299.99,
                    category: 'Accesorii',
                    stock: 30,
                    description: 'Tastatură mecanică cu switch-uri Cherry MX'
                },
                {
                    id: 4,
                    name: 'Monitor 27" 4K',
                    price: 1799.99,
                    category: 'Electronice',
                    stock: 10,
                    description: 'Monitor 4K UHD cu rată de refresh de 144Hz'
                }
            ]);

            this.createTable(this.tables.categories, [
                { id: 1, name: 'Electronice', description: 'Produse electronice diverse' },
                { id: 2, name: 'Accesorii', description: 'Accesorii pentru calculatoare' },
                { id: 3, name: 'Software', description: 'Licențe software' }
            ]);

            this.createTable(this.tables.users, [
                {
                    id: 1,
                    username: 'admin',
                    email: 'admin@magazin.ro',
                    role: 'admin',
                    created_at: new Date().toISOString()
                }
            ]);

            this.createTable(this.tables.orders, []);
            this.createTable(this.tables.order_items, []);
            this.createTable(this.tables.cart, []);

            localStorage.setItem('db_initialized', 'true');
        }
    }

    // Create or update a table
    createTable(tableName, data) {
        localStorage.setItem(tableName, JSON.stringify(data));
    }

    // Get all records from a table
    getTable(tableName) {
        const data = localStorage.getItem(tableName);
        return data ? JSON.parse(data) : [];
    }

    // Get a single record by ID
    getById(tableName, id) {
        const table = this.getTable(tableName);
        return table.find(record => record.id === id);
    }

    // Insert a new record
    insert(tableName, record) {
        const table = this.getTable(tableName);
        const newId = table.length > 0 ? Math.max(...table.map(r => r.id)) + 1 : 1;
        const newRecord = { ...record, id: newId };
        table.push(newRecord);
        this.createTable(tableName, table);
        return newRecord;
    }

    // Update a record
    update(tableName, id, updates) {
        const table = this.getTable(tableName);
        const index = table.findIndex(record => record.id === id);
        if (index !== -1) {
            table[index] = { ...table[index], ...updates };
            this.createTable(tableName, table);
            return table[index];
        }
        return null;
    }

    // Delete a record
    delete(tableName, id) {
        const table = this.getTable(tableName);
        const filtered = table.filter(record => record.id !== id);
        this.createTable(tableName, filtered);
        return filtered.length < table.length;
    }

    // Get database structure
    getDatabaseStructure() {
        return {
            products: {
                description: 'Tabelul pentru produse',
                columns: [
                    { name: 'id', type: 'INTEGER', primary_key: true, description: 'ID unic produs' },
                    { name: 'name', type: 'VARCHAR(255)', nullable: false, description: 'Nume produs' },
                    { name: 'price', type: 'DECIMAL(10,2)', nullable: false, description: 'Preț produs' },
                    { name: 'category', type: 'VARCHAR(100)', nullable: false, description: 'Categorie produs' },
                    { name: 'stock', type: 'INTEGER', nullable: false, description: 'Cantitate în stoc' },
                    { name: 'description', type: 'TEXT', nullable: true, description: 'Descriere produs' }
                ],
                records: this.getTable(this.tables.products).length
            },
            categories: {
                description: 'Tabelul pentru categorii',
                columns: [
                    { name: 'id', type: 'INTEGER', primary_key: true, description: 'ID unic categorie' },
                    { name: 'name', type: 'VARCHAR(100)', nullable: false, description: 'Nume categorie' },
                    { name: 'description', type: 'TEXT', nullable: true, description: 'Descriere categorie' }
                ],
                records: this.getTable(this.tables.categories).length
            },
            users: {
                description: 'Tabelul pentru utilizatori',
                columns: [
                    { name: 'id', type: 'INTEGER', primary_key: true, description: 'ID unic utilizator' },
                    { name: 'username', type: 'VARCHAR(100)', nullable: false, description: 'Nume utilizator' },
                    { name: 'email', type: 'VARCHAR(255)', nullable: false, description: 'Email utilizator' },
                    { name: 'role', type: 'VARCHAR(50)', nullable: false, description: 'Rol utilizator' },
                    { name: 'created_at', type: 'TIMESTAMP', nullable: false, description: 'Data creării' }
                ],
                records: this.getTable(this.tables.users).length
            },
            orders: {
                description: 'Tabelul pentru comenzi',
                columns: [
                    { name: 'id', type: 'INTEGER', primary_key: true, description: 'ID unic comandă' },
                    { name: 'user_id', type: 'INTEGER', foreign_key: 'users.id', description: 'ID utilizator' },
                    { name: 'total', type: 'DECIMAL(10,2)', nullable: false, description: 'Total comandă' },
                    { name: 'status', type: 'VARCHAR(50)', nullable: false, description: 'Status comandă' },
                    { name: 'created_at', type: 'TIMESTAMP', nullable: false, description: 'Data creării' }
                ],
                records: this.getTable(this.tables.orders).length
            },
            order_items: {
                description: 'Tabelul pentru produse din comenzi',
                columns: [
                    { name: 'id', type: 'INTEGER', primary_key: true, description: 'ID unic' },
                    { name: 'order_id', type: 'INTEGER', foreign_key: 'orders.id', description: 'ID comandă' },
                    { name: 'product_id', type: 'INTEGER', foreign_key: 'products.id', description: 'ID produs' },
                    { name: 'quantity', type: 'INTEGER', nullable: false, description: 'Cantitate' },
                    { name: 'price', type: 'DECIMAL(10,2)', nullable: false, description: 'Preț unitar' }
                ],
                records: this.getTable(this.tables.order_items).length
            },
            cart: {
                description: 'Tabelul pentru coșul de cumpărături',
                columns: [
                    { name: 'id', type: 'INTEGER', primary_key: true, description: 'ID unic' },
                    { name: 'product_id', type: 'INTEGER', foreign_key: 'products.id', description: 'ID produs' },
                    { name: 'quantity', type: 'INTEGER', nullable: false, description: 'Cantitate' }
                ],
                records: this.getTable(this.tables.cart).length
            }
        };
    }

    // Reset database
    resetDatabase() {
        localStorage.removeItem('db_initialized');
        localStorage.removeItem(this.tables.products);
        localStorage.removeItem(this.tables.users);
        localStorage.removeItem(this.tables.orders);
        localStorage.removeItem(this.tables.order_items);
        localStorage.removeItem(this.tables.categories);
        localStorage.removeItem(this.tables.cart);
        this.initializeDatabase();
    }
}

// Export database instance
const db = new Database();
