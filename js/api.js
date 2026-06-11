const API_BASE = 'http://localhost:8000/api';

async function request(endpoint, options = {}) {
    const url = `${API_BASE}${endpoint}`;
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers
    };
    const token = window.auth.getToken();
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    const config = {
        ...options,
        headers,
        credentials: 'include' // для куки refresh токена
    };
    const response = await fetch(url, config);
    if (response.status === 401) {
        window.auth.logout();
        window.location.href = 'login.html';
        throw new Error('Сессия истекла');
    }
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Ошибка запроса');
        console.log(error);
    }
    return response.json();
}

export function register(data) {
    return request('/registration', { method: 'POST', body: JSON.stringify(data) });
}

export function login(data) {
    return request('/login', { method: 'POST', body: JSON.stringify(data) });
}

export function logout() {
    return request('/logout', { method: 'POST' });
}

export function getMe() {
    return request('/me');
}

export function getTodos() {
    return request('/todo');
}

export function addTodo(description) {
    return request('/todo', { method: 'POST', body: JSON.stringify({ description }) });
}

export function updateTodo(id, completed) {
    return request(`/todo/${id}`, { method: 'PUT', body: JSON.stringify({ completed }) });
}

export function deleteTodo(id) {
    return request(`/todo/${id}`, { method: 'DELETE' });
}