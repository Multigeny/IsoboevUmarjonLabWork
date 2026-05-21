import { login } from './api.js';

const form = document.getElementById('loginForm');
const errorDiv = document.getElementById('errorMsg');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorDiv.textContent = '';
    const email = form.email.value;
    const password = form.password.value;
    try {
        const result = await login({ email, password });
        if (result.ok && result.data.accessToken) {
            window.auth.setToken(result.data.accessToken);
            window.location.href = 'todo.html';
        } else {
            errorDiv.textContent = result.message || 'Неверный email или пароль';
        }
    } catch (err) {
        errorDiv.textContent = err.message;
    }
});