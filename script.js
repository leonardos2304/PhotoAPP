/* ===================================
   LEONARDO STANKIĆ - JAVASCRIPT
   =================================== */

// PORTFOLIO PODACI
const portfolioItems = [
    { id: 1, category: 'portreti', title: 'Korporativni Portreti', desc: 'LinkedIn i korporativne fotografije sa kontroliranim osvjetljenjem' },
    { id: 2, category: 'portreti', title: 'Obiteljska Fotografija', desc: 'Prirodne i topline obiteljske fotografije u prirodnom okruženju' },
    { id: 3, category: 'portreti', title: 'Beauty Portreti', desc: 'Profesionalna beauty fotografija s premium osvjetljenjem' },
    { id: 4, category: 'krajolika', title: 'Zalazak Sunca', desc: 'Magični moment zalaska sunca iz idejne lokacije' },
    { id: 5, category: 'krajolika', title: 'Astrofotografija', desc: 'Spektakularna fotografija zvijezda i Mliječne pruge' },
    { id: 6, category: 'krajolika', title: 'Planinski Pejzaž', desc: 'Dramatizirajući krajolik planinskog masiva' },
    { id: 7, category: 'eventi', title: 'Vjenčanja', desc: 'Dokumentarna fotografija vjenčanja od posebnih momenata i emocija' },
    { id: 8, category: 'eventi', title: 'Rođendani', desc: 'Prirodne i spontane fotografije od proslavljanja' },
    { id: 9, category: 'eventi', title: 'Korporativni Eventi', desc: 'Profesionalna dokumentacija korporativnog događaja' }
];

// SHOP PODACI
const packages = [
    { id: 1, name: 'Portretna Sesija', price: 350, desc: '2 sata fotografiranja + 50+ retuširane fotografije' },
    { id: 2, name: 'Obiteljska Fotografija', price: 450, desc: '3 sata + 80+ fotografija + 10 printova' },
    { id: 3, name: 'Vjenčanje - Osnovno', price: 1200, desc: '8 sati + 400+ fotografija + album' },
    { id: 4, name: 'Vjenčanje - Premium', price: 1800, desc: '10+ sati + dva fotografa + sve usluge' },
    { id: 5, name: 'Event Dokumentacija', price: 500, desc: '4 sata + 150+ fotografija + video highlights' },
    { id: 6, name: 'Custom Paket', price: null, desc: 'Prilagođena ponuda - kontaktirajte me direktno' }
];

// KOŠARICA
let cart = [];

// RENDERIRANJE PORTFOLIJA
function renderPortfolio(filter = 'sve') {
    const grid = document.getElementById('portfolioGrid');
    if (!grid) return;

    const filtered = filter === 'sve' ? portfolioItems : portfolioItems.filter(p => p.category === filter);
    
    grid.innerHTML = filtered.map(item => `
        <div class="card">
            <div class="card-icon" style="font-size: 2rem; text-align: center; background: linear-gradient(135deg, var(--accent) 0%, var(--primary) 100%); color: white; padding: 1rem; border-radius: 0.5rem;">
                ${item.category === 'portreti' ? '👨' : item.category === 'krajolika' ? '🌅' : '💍'}
            </div>
            <span class="card-category">${item.category}</span>
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
        </div>
    `).join('');
}

// RENDERIRANJE SHOP-a
function renderShop() {
    const grid = document.getElementById('shopGrid');
    if (!grid) return;

    grid.innerHTML = packages.map(pkg => `
        <div class="card">
            <h3>${pkg.name}</h3>
            <div style="font-size: 1.5rem; font-weight: 700; color: var(--accent); margin-bottom: 1rem;">
                ${pkg.price ? pkg.price + ' €' : 'Dogovori se'}
            </div>
            <p>${pkg.desc}</p>
            <button class="btn" onclick="addToCart('${pkg.name}', ${pkg.price || 0})" style="width: 100%;">
                Dodaj u Košaricu
            </button>
        </div>
    `).join('');
}

// DODAJ U KOŠARICU
function addToCart(name, price) {
    if (price === 0) {
        alert('Za Custom paket molim vas kontaktirajte me direktno!');
        return;
    }
    cart.push({ name, price, id: Date.now() });
    updateCart();
    alert(`✅ "${name}" je dodan u košaricu!`);
}

// OBRIŠI IZ KOŠARICE
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// AŽURIRAJ PRIKAZ KOŠARICE
function updateCart() {
    const container = document.getElementById('cartItems');
    const countEl = document.getElementById('cartCount');
    const quantityEl = document.getElementById('cartQuantity');
    const totalEl = document.getElementById('cartTotal');

    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = '<div class="cart-empty">Košarica je prazna</div>';
        if (countEl) countEl.textContent = '0';
        if (quantityEl) quantityEl.textContent = '0';
        if (totalEl) totalEl.textContent = '0 €';
        return;
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <span class="cart-item-price">${item.price} €</span>
            </div>
            <button class="btn-remove" onclick="removeFromCart(${item.id})">✕</button>
        </div>
    `).join('');

    if (countEl) countEl.textContent = cart.length;
    if (quantityEl) quantityEl.textContent = cart.length;
    if (totalEl) totalEl.textContent = total + ' €';
}

// OČISTI KOŠARICU
function clearCart() {
    if (cart.length === 0) {
        alert('Košarica je već prazna!');
        return;
    }
    if (confirm('Jeste li sigurni da trebate obrisati sve stavke?')) {
        cart = [];
        updateCart();
        alert('Košarica je očišćena');
    }
}

// FILTRIRAJ PORTFOLIO
function filterPortfolio(category) {
    renderPortfolio(category);
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

// SLANJE KONTAKT FORME
function sendMessage(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value || 'Nije navedeno';
    const service = document.getElementById('service').value;
    const date = document.getElementById('date').value || 'Nije navedeno';
    const message = document.getElementById('message').value;

    const cartItems = cart.map(item => `${item.name} (${item.price}€)`).join(', ') || 'Nema stavki u košarici';
    const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

    const confirmMessage = `
✅ HVALA ŠTO STE MI SE JAVILI!

━━━━━━━━━━━━━━━━━━━━━━━━
VAŠI PODACI:
Ime: ${name}
Email: ${email}
Telefon: ${phone}
Usluga: ${service}
Datum: ${date}

PORUKA:
${message}

━━━━━━━━━━━━━━━━━━━━━━━━
SADRŽAJ KOŠARICE:
${cartItems}
Ukupna vrijednost: ${cartTotal}€

━━━━━━━━━━━━━━━━━━━━━━━━

Odgovoriti ću vam što je prije moguće.
Hvala na povjerenju!

- Leonardo Stankić
📧 leonardo@fotografija.hr
📞 +385 91 234 567
    `;

    alert(confirmMessage);
    document.getElementById('contactForm').reset();
}

// NAVIGACIJA - AKTIVNA STRANICA
function updateActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
}

// INICIJALIZACIJA PRI UČITAVANJU
document.addEventListener('DOMContentLoaded', () => {
    renderPortfolio();
    renderShop();
    updateActiveNav();
    
    // ALERT PRIMJER (zadatak 7)
    console.log('✅ Stranica je učitana! Dobrodošli na Leonardo Stankić - Fotografski Portfolio');
});

// BROJAČ KLIKANJA (zadatak 8 - dodatni JS primjer)
let clickCount = 0;
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn') && !e.target.classList.contains('filter-btn') && !e.target.classList.contains('btn-remove') && !e.target.classList.contains('btn-secondary')) {
        clickCount++;
        if (clickCount % 5 === 0) {
            console.log(`🎯 Izvršeno ${clickCount} klikanja na gumbe!`);
        }
    }
});