const catalog = [
    { id: 1, name: "كاميرا الأفق Pro", price: 2900, icon: "📸" },
    { id: 2, name: "ساعة الكرونوغراف", price: 1200, icon: "⌚" },
    { id: 3, name: "هاتف المستقبل X", price: 1500, icon: "📱" },
    { id: 4, name: "سماعات الاستوديو", price: 600, icon: "🎧" },
    { id: 5, name: "لوحي الإبداع", price: 1100, icon: "📟" },
    { id: 6, name: "محطة العمل Pro", price: 4500, icon: "🖥️" }
];

let cart = [];

// الماوس
const cursor = document.querySelector('.cursor');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// حقن المنتجات
const grid = document.getElementById('productGrid');
function initGrid() {
    grid.innerHTML = catalog.map(p => `
        <div class="p-card">
            <span style="font-size:5rem; display:block; margin-bottom:20px;">${p.icon}</span>
            <h3>${p.name}</h3>
            <p style="color:var(--gold); font-weight:700; margin:15px 0;">${p.price} $</p>
            <button class="btn-prime" style="width:100%; justify-content:center" onclick="addToCart(${p.id})">أضف للحقيبة</button>
        </div>
    `).join('');
}

// التحكم بالسلة
const drawer = document.getElementById('cartDrawer');
const overlay = document.getElementById('overlay');

document.getElementById('cartTrigger').onclick = () => { drawer.classList.add('active'); overlay.style.display = 'block'; };
document.getElementById('closeDrawer').onclick = () => { drawer.classList.remove('active'); overlay.style.display = 'none'; };
overlay.onclick = () => { drawer.classList.remove('active'); overlay.style.display = 'none'; };

function addToCart(id) {
    const item = catalog.find(x => x.id === id);
    cart.push(item);
    updateCartUI();
}

function updateCartUI() {
    const container = document.getElementById('cartItems');
    document.getElementById('cartCount').innerText = cart.length;
    
    if (cart.length === 0) {
        container.innerHTML = '<div class="empty-msg">الحقيبة فارغة..</div>';
    } else {
        container.innerHTML = cart.map((item, idx) => `
            <div style="display:flex; justify-content:space-between; margin-bottom:15px; border-bottom:1px solid #222; padding-bottom:10px;">
                <span>${item.name}</span>
                <span style="color:var(--gold)">${item.price} $</span>
            </div>
        `).join('');
    }
    
    const total = cart.reduce((s, i) => s + i.price, 0);
    document.getElementById('totalAmount').innerText = total + ' $';
}

function scrollToSection(id) { document.getElementById(id).scrollIntoView({ behavior: 'smooth' }); }

initGrid();