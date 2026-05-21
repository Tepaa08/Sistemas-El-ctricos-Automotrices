const productosDB = {
    sensores: [
        { id: 1, nombre: "Sensor Pro-X", precio: 1500, img: "imagenes/Prox.jpg", modelo: "Audi A3, A4 (2018-2023)", desc: "Sensor de oxígeno de alta precisión." },
        { id: 2, nombre: "Eco-Check S2", precio: 1200, img: "imagenes/Guage.jpg", modelo: "VW Golf, Jetta (2015+)", desc: "Optimiza la mezcla de combustible." },
        { id: 3, nombre: "Turbo-Gauge", precio: 1800, img: "imagenes/Ecos2.png", modelo: "BMW Serie 3, Serie 5", desc: "Monitoreo de presión de turbo." }
    ],
    pantallas: [
        { id: 4, nombre: "Tesla-Vision 12\"", precio: 5800, img: "imagenes/teslav.png", modelo: "Universal (Doble DIN)", desc: "Android 13, 4K, CarPlay." },
        { id: 5, nombre: "OEM Display", precio: 3400, img: "imagenes/oem.png", modelo: "Mercedes Benz GLA", desc: "Reemplazo original Plug & Play." }
    ],
    gps: [
        { id: 6, nombre: "Stealth Track", precio: 2100, img: "imagenes/stealth.png", modelo: "Cualquier vehículo 12V", desc: "Rastreo satelital indetectable." }
    ]
};

let carrito = [];

document.querySelectorAll('.accordion-header').forEach(button => {
    button.addEventListener('click', () => {
        const item = button.parentElement;
        const content = item.querySelector('.accordion-content');
        const isActive = item.classList.contains('active');


        document.querySelectorAll('.accordion-item').forEach(other => {
            other.classList.remove('active');
            other.querySelector('.accordion-content').style.maxHeight = null;
        });


        if (!isActive) {
            item.classList.add('active');
            content.style.maxHeight = content.scrollHeight + "px";
        }
    });
});

function openModal(cat) {
    const grid = document.getElementById('modal-grid');
    grid.innerHTML = '';
    document.getElementById('modal-title').innerText = "Modelos de " + cat.toUpperCase();
    
    productosDB[cat].forEach(p => {
        grid.innerHTML += `
            <div style="background:#1c1c1e; padding:20px; border-radius:10px; border:1px solid #333; text-align:center;">
                <img src="${p.img}" style="width:100%; border-radius:8px; height:130px; object-fit:cover;">
                <h4 style="margin:10px 0;">${p.nombre}</h4>
                <p style="font-size:0.8rem; color:#888;">${p.desc}</p>
                <p style="color:var(--accent); font-weight:bold; font-size:1.2rem; margin:10px 0;">$${p.precio}</p>
                <button onclick="addToCart(${p.id}, '${p.nombre}', ${p.precio})" style="width:100%; background:var(--accent); border:none; padding:10px; border-radius:5px; font-weight:bold; cursor:pointer;">Añadir</button>
            </div>`;
    });
    document.getElementById('product-modal').style.display = 'block';
}

function closeModal() { document.getElementById('product-modal').style.display = 'none'; }
function toggleCart() { document.getElementById('cart-sidebar').classList.toggle('active'); }

function addToCart(id, nombre, precio) {
    const existe = carrito.find(item => item.id === id);
    if (existe) {
        existe.cantidad++;
    } else {
        carrito.push({ id, nombre, precio, cantidad: 1 });
    }
    updateCartUI();
}

function changeQuantity(id, delta) {
    const item = carrito.find(i => i.id === id);
    if (item) {
        item.cantidad += delta;
        if (item.cantidad <= 0) {
            carrito = carrito.filter(i => i.id !== id);
        }
    }
    updateCartUI();
}

function updateCartUI() {
    const list = document.getElementById('cart-items');
    let total = 0, count = 0;
    list.innerHTML = '';

    carrito.forEach(item => {
        total += item.precio * item.cantidad;
        count += item.cantidad;
        list.innerHTML += `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px; border-bottom:1px solid #222; padding-bottom:10px">
                <div>
                    <p style="margin:0; font-weight:bold;">${item.nombre}</p>
                    <div style="display:flex; align-items:center; gap:10px; margin-top:5px;">
                        <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
                        <span>${item.cantidad}</span>
                        <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <strong style="color:var(--accent)">$${(item.precio * item.cantidad).toLocaleString()}</strong>
            </div>`;
    });

    document.getElementById('cart-count').innerText = count;
    document.getElementById('total-price').innerText = total.toLocaleString();
}

function processOrder() {
    if (carrito.length === 0) return alert("Tu carrito está vacío.");
    const metodo = document.getElementById('payment-method').value;
    alert(`¡Gracias por tu compra!\nMétodo: ${metodo}\nTotal: $${document.getElementById('total-price').innerText}`);
    carrito = [];
    updateCartUI();
    toggleCart();
}

window.onclick = function(e) { if (e.target == document.getElementById('product-modal')) closeModal(); }