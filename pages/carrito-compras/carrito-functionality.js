document.addEventListener('DOMContentLoaded', () => {
    const CART_KEY = 'limpiezaProCart';
    const cartItemsContainer = document.querySelector('.cart-items');
    const summarySubtotalEl = document.getElementById('summary-subtotal');
    const summaryShippingEl = document.getElementById('summary-shipping');
    const summaryTotalEl = document.getElementById('summary-total');
    const cartEmptyMsg = document.querySelector('.cart-empty');
    const cartSummary = document.querySelector('.cart-summary');

    const PEN = new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' });

    const getCart = () => JSON.parse(localStorage.getItem(CART_KEY)) || [];
    const saveCart = (cart) => localStorage.setItem(CART_KEY, JSON.stringify(cart));

    function renderCart() {
        const cart = getCart();
        cartItemsContainer.innerHTML = ''; 

        if (cart.length === 0) {
              cartItemsContainer.innerHTML = '<p class="cart-empty">Tu carrito está vacío.</p>';
            if (cartSummary) cartSummary.style.display = 'none';
            return;
        }

        if (cartEmptyMsg) cartEmptyMsg.hidden = true;
        if (cartSummary) cartSummary.style.display = 'block';
        
        let subtotal = 0;

        cart.forEach((item, index) => {
            const itemSubtotal = item.price * item.quantity;
            subtotal += itemSubtotal;

            const itemEl = document.createElement('article');
            itemEl.className = 'cart-item';
            itemEl.innerHTML = `
                <img class="cart-item-img" src="${item.img}" alt="${item.title}" />
                <div class="cart-item-info">
                    <h3 class="cart-item-title">${item.title}</h3>
                    <p class="cart-item-price">${PEN.format(item.price)}</p>
                    <div class="cart-item-qty">
                        <label for="qty-${index}">Cantidad</label>
                        <input id="qty-${index}" data-index="${index}" name="qty-${index}" type="number" min="1" value="${item.quantity}" />
                    </div>
                </div>
                <p class="cart-item-subtotal">${PEN.format(itemSubtotal)}</p>
                <button class="btn btn--link cart-item-remove" data-index="${index}" type="button">Quitar</button>
            `;
            cartItemsContainer.appendChild(itemEl);
        });
        
        
        document.querySelectorAll('.cart-item[style="display: none;"]').forEach(el => el.remove());


        const shipping = 9.90;
        if (summarySubtotalEl) summarySubtotalEl.textContent = PEN.format(subtotal);
        if (summaryShippingEl) summaryShippingEl.textContent = PEN.format(shipping);
        if (summaryTotalEl) summaryTotalEl.textContent = PEN.format(subtotal + shipping);
    }

    cartItemsContainer.addEventListener('change', (e) => {
        if (e.target.matches('input[type="number"]')) {
            const index = parseInt(e.target.dataset.index, 10);
            const newQuantity = parseInt(e.target.value, 10);
            const cart = getCart();
            if (cart[index] && newQuantity > 0) {
                cart[index].quantity = newQuantity;
                saveCart(cart);
                renderCart();
            }
        }
    });

    cartItemsContainer.addEventListener('click', (e) => {
        if (e.target.matches('.cart-item-remove')) {
            const index = parseInt(e.target.dataset.index, 10);
            let cart = getCart();
            cart.splice(index, 1);
            saveCart(cart);
            renderCart();
        }
    });

    renderCart();
});