const urlParams = new URLSearchParams(window.location.search);
const postId = urlParams.get('id');

const container = document.getElementById('post-detail');

function showError(message) {
    container.innerHTML = `<div style="color: red; padding: 20px; border: 1px solid red; border-radius: 8px;">
        <strong>Ошибка:</strong> ${message}
    </div>`;
}

function renderComments(comments) {
    if (!comments.length) return '<p>Комментариев нет.</p>';
    return `
        <h3>Комментарии (${comments.length})</h3>
        <div style="margin-top: 20px;">
            ${comments.map(comment => `
                <div style="border-bottom: 1px solid #eee; padding: 12px 0;">
                    <strong>${comment.name}</strong> (${comment.email})
                    <p style="margin-top: 8px;">${comment.body}</p>
                </div>
            `).join('')}
        </div>
    `;
}

async function loadPostAndComments() {
    if (!postId) {
        showError('ID поста не указан в адресе (например, ?id=1)');
        return;
    }

    try {
        const postRes = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
        if (!postRes.ok) throw new Error(`Пост не найден (статус ${postRes.status})`);
        const post = await postRes.json();

        const commentsRes = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`);
        if (!commentsRes.ok) throw new Error(`Не удалось загрузить комментарии (статус ${commentsRes.status})`);
        const comments = await commentsRes.json();

        container.innerHTML = `
            <h1>${post.title}</h1>
            <div style="background: #f9f9f9; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <p>${post.body}</p>
            </div>
            ${renderComments(comments)}
            <p><a href="catalog.html">← Назад к списку постов</a></p>
        `;
    } catch (error) {
        console.error(error);
        showError(error.message);
    }
}

loadPostAndComments();