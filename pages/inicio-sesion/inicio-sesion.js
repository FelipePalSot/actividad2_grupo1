document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.form');
    const nameInput = document.getElementById('nombre');

    form.addEventListener('submit', (e) => {
        if (nameInput.value) {
            localStorage.setItem('limpiezaProUser', nameInput.value.trim());
        }
    });
});