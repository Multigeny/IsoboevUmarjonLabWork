import { register } from './api.js';

const form = document.getElementById('registerForm');
const errorDiv = document.getElementById('errorMsg');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorDiv.textContent = '';
    const formData = new FormData(form);
    const name = formData.get('name');
    const email = formData.get('email');
    const age = parseInt(formData.get('age'));
    const password = formData.get('password');
    const passwordConfirm = formData.get('password_confirm');

    if (password !== passwordConfirm) {
        errorDiv.textContent = 'Пароли не совпадают';
        return;
    }
    if (password.length < 3) {
        errorDiv.textContent = 'Пароль слишком короткий';
        return;
    }
    try {
        const result = await register({ name, email, age, password });
        // бэкенд возвращает { ok: true, data: { user, accessToken, refreshToken } }
        if (result.ok && result.data.accessToken) {
            window.auth.setToken(result.data.accessToken);
            window.location.href = 'todo.html';
        } else {
            errorDiv.textContent = result.message || 'Ошибка регистрации';
        }
    } catch (err) {
        errorDiv.textContent = err.message;
    }
});