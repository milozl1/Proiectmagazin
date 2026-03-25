# Proiect Magazin Online - Structură Completă Bază de Date

## 📍 Locația Fișierelor

Toate fișierele proiectului sunt localizate în:
```
/home/runner/work/Proiectmagazin/Proiectmagazin/
```

### Structura Proiectului:
```
Proiectmagazin/
├── index.html          # Pagina principală a magazinului
├── styles.css          # Stilurile pentru interfața grafică
├── database.js         # Structura completă a bazei de date
├── app.js             # Logica aplicației
└── README.md          # Acest fișier cu instrucțiuni
```

## 🚀 Cum să Accesezi Proiectul în Browser

### Metoda 1: Deschidere Directă (Cea mai simplă)

1. **Navighează la locația fișierului:**
   ```bash
   cd /home/runner/work/Proiectmagazin/Proiectmagazin
   ```

2. **Deschide fișierul `index.html` în browser:**
   - **Pe Windows:**
     - Dublu-click pe fișierul `index.html` SAU
     - Click dreapta pe `index.html` → "Open with" → Alege browser-ul preferat (Chrome, Firefox, Edge)
   
   - **Pe Linux:**
     ```bash
     xdg-open index.html
     ```
     sau
     ```bash
     firefox index.html
     # sau
     google-chrome index.html
     ```
   
   - **Pe Mac:**
     ```bash
     open index.html
     ```

### Metoda 2: Folosind un Server Local

Dacă preferi să rulezi un server local (recomandat pentru dezvoltare):

#### Cu Python (Python 3):
```bash
cd /home/runner/work/Proiectmagazin/Proiectmagazin
python3 -m http.server 8000
```
Apoi accesează în browser: `http://localhost:8000`

#### Cu Node.js (dacă ai npx instalat):
```bash
cd /home/runner/work/Proiectmagazin/Proiectmagazin
npx http-server -p 8000
```
Apoi accesează în browser: `http://localhost:8000`

#### Cu PHP (dacă ai PHP instalat):
```bash
cd /home/runner/work/Proiectmagazin/Proiectmagazin
php -S localhost:8000
```
Apoi accesează în browser: `http://localhost:8000`

### Metoda 3: Folosind Visual Studio Code

Dacă folosești VS Code:
1. Deschide folderul proiectului în VS Code
2. Instalează extensia "Live Server"
3. Click dreapta pe `index.html` → "Open with Live Server"

## 📊 Structura Bazei de Date

Proiectul include o **bază de date completă** cu următoarele tabele:

### 1. **products** (Produse)
- `id` - INTEGER (PRIMARY KEY)
- `name` - VARCHAR(255) (NOT NULL)
- `price` - DECIMAL(10,2) (NOT NULL)
- `category` - VARCHAR(100) (NOT NULL)
- `stock` - INTEGER (NOT NULL)
- `description` - TEXT

### 2. **categories** (Categorii)
- `id` - INTEGER (PRIMARY KEY)
- `name` - VARCHAR(100) (NOT NULL)
- `description` - TEXT

### 3. **users** (Utilizatori)
- `id` - INTEGER (PRIMARY KEY)
- `username` - VARCHAR(100) (NOT NULL)
- `email` - VARCHAR(255) (NOT NULL)
- `role` - VARCHAR(50) (NOT NULL)
- `created_at` - TIMESTAMP (NOT NULL)

### 4. **orders** (Comenzi)
- `id` - INTEGER (PRIMARY KEY)
- `user_id` - INTEGER (FOREIGN KEY → users.id)
- `total` - DECIMAL(10,2) (NOT NULL)
- `status` - VARCHAR(50) (NOT NULL)
- `created_at` - TIMESTAMP (NOT NULL)

### 5. **order_items** (Produse din Comenzi)
- `id` - INTEGER (PRIMARY KEY)
- `order_id` - INTEGER (FOREIGN KEY → orders.id)
- `product_id` - INTEGER (FOREIGN KEY → products.id)
- `quantity` - INTEGER (NOT NULL)
- `price` - DECIMAL(10,2) (NOT NULL)

### 6. **cart** (Coș de Cumpărături)
- `id` - INTEGER (PRIMARY KEY)
- `product_id` - INTEGER (FOREIGN KEY → products.id)
- `quantity` - INTEGER (NOT NULL)

## 🎯 Funcționalități Disponibile

### Pentru Vizitatori:
1. **Vizualizare Produse** - Vezi toate produsele disponibile
2. **Adăugare în Coș** - Adaugă produse în coșul de cumpărături
3. **Gestionare Coș** - Vezi și șterge produse din coș
4. **Finalizare Comandă** - Plasează comenzi

### Pentru Admin:
1. **Adăugare Produse Noi** - Adaugă produse în baza de date
2. **Vizualizare Structură BD** - Vezi structura completă a bazei de date
3. **Resetare Bază de Date** - Resetează la datele inițiale

## 📱 Navigare în Aplicație

Aplicația are 4 secțiuni principale accesibile din meniul de sus:

1. **Acasă** - Pagina de bun venit
2. **Produse** - Lista cu toate produsele disponibile
3. **Coș** - Coșul tău de cumpărături
4. **Admin** - Panou de administrare (adaugă produse, vezi structura BD)

## 💾 Stocare Date

Proiectul folosește **localStorage** pentru a simula o bază de date reală. Toate datele sunt stocate local în browser-ul tău și persistă între sesiuni.

## 🔄 Resetare Bază de Date

Dacă dorești să resetezi baza de date la starea inițială:
1. Accesează secțiunea **Admin**
2. Click pe butonul **"Afișează Structura Bazei de Date"**
3. Scroll în jos și click pe **"Resetează Baza de Date"**

SAU

Șterge datele localStorage din Developer Tools:
- Apasă `F12` pentru a deschide Developer Tools
- Mergi la tab-ul "Application" (Chrome) sau "Storage" (Firefox)
- Click pe "Local Storage"
- Șterge toate cheile

## 🛠️ Tehnologii Folosite

- **HTML5** - Structura paginii
- **CSS3** - Stilizare și design responsive
- **JavaScript (Vanilla)** - Logica aplicației
- **localStorage** - Simulare bază de date

## 📝 Note

- Proiectul este complet funcțional și poate fi rulat offline
- Nu necesită server backend sau bază de date externă
- Toate datele sunt stocate local în browser
- Design responsive - funcționează pe desktop și mobile

## 🎨 Captură de Ecran

După ce deschizi `index.html` în browser, vei vedea:
- Un header cu navigare
- Secțiune de produse cu carduri colorate
- Coș de cumpărături funcțional
- Panou admin pentru gestionarea produselor

## 📧 Suport

Pentru întrebări sau probleme, deschide un issue pe GitHub.

---

**Proiect creat pentru demonstrarea unei structuri complete de bază de date pentru un magazin online.**
