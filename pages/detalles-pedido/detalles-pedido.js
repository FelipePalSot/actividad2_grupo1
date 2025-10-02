document.addEventListener('DOMContentLoaded', () => {
    const CART_KEY = 'limpiezaProCart';
    const miniCartList = document.querySelector('.mini-cart');
    const summarySubtotalEl = document.querySelector('.summary__row:nth-child(1) dd');
    const summaryShippingEl = document.querySelector('.summary__row:nth-child(2) dd');
    const summaryTotalEl = document.querySelector('.summary__row--total dd strong');

    const PEN = new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' });
    const getCart = () => JSON.parse(localStorage.getItem(CART_KEY)) || [];

    function renderSummary() {
        const cart = getCart();
        if (!miniCartList) return;
        
        miniCartList.innerHTML = ''; // Limpiar
        let subtotal = 0;

        if (cart.length === 0) {
            miniCartList.innerHTML = '<li>No hay productos en el carrito.</li>';
            return;
        }

        cart.forEach(item => {
            const itemSubtotal = item.price * item.quantity;
            subtotal += itemSubtotal;
            const itemEl = document.createElement('li');
            itemEl.className = 'mini-cart__item';
            itemEl.innerHTML = `
                <img src="${item.img}" alt="" />
                <span>${item.title} ×${item.quantity}</span>
                <strong>${PEN.format(itemSubtotal)}</strong>
            `;
            miniCartList.appendChild(itemEl);
        });

        const shipping = 9.90;
        if (summarySubtotalEl) summarySubtotalEl.textContent = PEN.format(subtotal);
        if (summaryShippingEl) summaryShippingEl.textContent = PEN.format(shipping);
        if (summaryTotalEl) summaryTotalEl.textContent = PEN.format(subtotal + shipping);
    }

    renderSummary();
});