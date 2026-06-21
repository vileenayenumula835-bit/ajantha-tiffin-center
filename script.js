let cart = [];
let currentOrder = {};

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const item = this.parentElement;
        const name = item.dataset.name;
        const price = parseInt(item.dataset.price);

        const existing = cart.find(i => i.name === name);
        if (existing) {
            existing.qty++;
        } else {
            cart.push({ name, price, qty: 1 });
        }

        updateCart();
        btn.innerText = 'Added ✓';
        btn.style.background = '#2e7d32';
        setTimeout(() => {
            btn.innerText = 'Add to Cart';
            btn.style.background = '#4caf50';
        }, 1000);
    });
});

function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartFooter = document.getElementById('cartFooter');

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Cart empty ga undi. Menu nunchi items add cheyandi.</p>';
        cartFooter.style.display = 'none';
        cartCount.innerText = '0';
        return;
    }

    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.qty;
        cartItems.innerHTML += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <strong>${item.name}</strong><br>
                    ₹${item.price} x ${item.qty} = ₹${item.price * item.qty}
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="changeQty(${index}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
                    <button class="remove-btn" onclick="removeItem(${index})">✕</button>
                </div>
            </div>
        `;
    });

    document.getElementById('cartTotal').innerText = total;
    cartFooter.style.display = 'block';
    cartCount.innerText = cart.reduce((sum, item) => sum + item.qty, 0);
}

function changeQty(index, change) {
    cart[index].qty += change;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    updateCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

function openCart() {
    updateCart();
    document.getElementById('cartModal').style.display = 'block';
}

function proceedToCheckout() {
    if (cart.length === 0) {
        alert('Cart empty undi!');
        return;
    }

    closeModal('cartModal');
    const orderItemsList = document.getElementById('orderItemsList');
    let total = 0;
    orderItemsList.innerHTML = '';

    cart.forEach(item => {
        total += item.price * item.qty;
        orderItemsList.innerHTML += `<p>• ${item.name} x ${item.qty} = ₹${item.price * item.qty}</p>`;
    });

    document.getElementById('finalTotal').innerText = total;
    document.getElementById('orderModal').style.display = 'block';
}

document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const payment = document.getElementById('payment').value;

    let total = 0;
    cart.forEach(item => { total += item.price * item.qty; });

    currentOrder = {
        orderId: 'AJ' + Date.now().toString().slice(-6),
        date: new Date().toLocaleString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }),
        name, phone, address, payment, total,
        items: [...cart]
    };

    closeModal('orderModal');

    // Show success popup
    document.getElementById('successModal').style.display = 'block';

    // After 2 seconds, show receipt
    setTimeout(() => {
        closeModal('successModal');
        showReceipt();
    }, 2000);

    cart = [];
    updateCart();
    document.getElementById('orderForm').reset();
});

function showReceipt() {
    document.getElementById('orderId').innerText = currentOrder.orderId;
    document.getElementById('orderDate').innerText = currentOrder.date;
    document.getElementById('rName').innerText = currentOrder.name;
    document.getElementById('rPhone').innerText = currentOrder.phone;
    document.getElementById('rAddress').innerText = currentOrder.address;
    document.getElementById('rPayment').innerText = currentOrder.payment;
    document.getElementById('rTotal').innerText = currentOrder.total;

    const rItemsList = document.getElementById('rItemsList');
    rItemsList.innerHTML = '<p><strong>Items Ordered:</strong></p>';
    currentOrder.items.forEach(item => {
        rItemsList.innerHTML += `<p>• ${item.name} x ${item.qty} = ₹${item.price * item.qty}</p>`;
    });

    document.getElementById('receiptModal').style.display = 'block';
}

function showThankYou() {
    closeModal('receiptModal');
    document.getElementById('thankYouModal').style.display = 'block';

    setTimeout(() => {
        closeModal('thankYouModal');
    }, 3000);
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}

console.log("Ajantha Tiffin Center - Popup Flow Loaded");