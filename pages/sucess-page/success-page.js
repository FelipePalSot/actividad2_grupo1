document.addEventListener('DOMContentLoaded', () => {
    const CART_KEY = 'limpiezaProCart';

    localStorage.removeItem(CART_KEY);

    console.log('Carrito limpiado. ¡Gracias por tu compra!');
});