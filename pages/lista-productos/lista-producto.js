document.addEventListener('DOMContentLoaded', () => {
    const CART_KEY = 'limpiezaProCart';

   
    const getCart = () => JSON.parse(localStorage.getItem(CART_KEY)) || [];

    
    const saveCart = (cart) => localStorage.setItem(CART_KEY, JSON.stringify(cart));

    
    document.querySelectorAll('.product__actions .btn').forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault(); 
            const card = e.target.closest('.product');
            
            const product = {
                id: card.querySelector('.product__title').textContent.trim(), 
                title: card.querySelector('.product__title').textContent.trim(),
                price: parseFloat(card.querySelector('.product__price').textContent.replace('S/ ', '')),
                img: card.querySelector('.product__img').src,
                quantity: 1
            };

            const cart = getCart();
            const existingProductIndex = cart.findIndex(item => item.id === product.id);

            if (existingProductIndex > -1) {
                cart[existingProductIndex].quantity += 1; 
            } else {
                cart.push(product); 
            }

            saveCart(cart);
            
            
            e.target.textContent = '¡Agregado!';
            setTimeout(() => {
                e.target.textContent = 'Agregar';
            }, 1000);

            alert(`${product.title} ha sido agregado al carrito.`);
        });
    });
});