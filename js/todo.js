import { getMe, getTodos, addTodo, updateTodo, deleteTodo, logout } from './api.js';

if (!window.auth.isAuthenticated()) {
    window.location.href = 'login.html';
}

const userInfoDiv = document.getElementById('userInfo');
const todoListDiv = document.getElementById('todoList');
const todoForm = document.getElementById('todoForm');
const logoutBtn = document.getElementById('logoutBtn');

async function loadUser() {
    try {
        const res = await getMe();
        if (res.ok && res.data) {
            userInfoDiv.innerHTML = `Привет, ${res.data.name} (${res.data.email})`;
        }
    } catch (err) {
        console.error(err);
    }
}

async function loadTodos() {
    try {
        const res = await getTodos();
        if (res.ok && res.data) {
            renderTodos(res.data);
        } else {
            todoListDiv.innerHTML = '<p>Нет задач</p>';
        }
    } catch (err) {
        todoListDiv.innerHTML = `<p class="error">${err.message}</p>`;
    }
}

function renderTodos(todos) {
    if (!todos.length) {
        todoListDiv.innerHTML = '<p>Нет задач. Добавьте первую!</p>';
        return;
    }
    todoListDiv.innerHTML = '';
    todos.forEach(todo => {
        const div = document.createElement('div');
        div.className = 'todo-item';
        div.dataset.id = todo.id;
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = todo.completed;
        cb.addEventListener('change', async () => {
            // Оптимистичное обновление UI не делаем, ждём ответа сервера
            try {
                await updateTodo(todo.id, cb.checked);
                // После успеха обновляем класс
                const span = div.querySelector('span');
                if (cb.checked) span.classList.add('completed');
                else span.classList.remove('completed');
            } catch (err) {
                cb.checked = !cb.checked;
                alert('Не удалось изменить статус');
            }
        });
        const span = document.createElement('span');
        span.textContent = todo.description;
        if (todo.completed) span.classList.add('completed');
        const delBtn = document.createElement('button');
        delBtn.textContent = 'Удалить';
        delBtn.addEventListener('click', async () => {
            if (confirm('Удалить задачу?')) {
                try {
                    await deleteTodo(todo.id);
                    loadTodos(); // перезагружаем список
                } catch (err) {
                    alert('Ошибка удаления');
                }
            }
        });
        div.appendChild(cb);
        div.appendChild(span);
        div.appendChild(delBtn);
        todoListDiv.appendChild(div);
    });
}

todoForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const description = todoForm.description.value.trim();
    if (!description) return;
    try {
        await addTodo(description);
        todoForm.reset();
        loadTodos();
    } catch (err) {
        alert('Не удалось добавить задачу');
    }
});

logoutBtn.addEventListener('click', async () => {
    try {
        await logout();
    } catch (err) {}
    window.auth.logout();
    window.location.href = 'login.html';
});

loadUser();
loadTodos();