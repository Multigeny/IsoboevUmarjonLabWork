const getId = () => {
    const params = new URLSearchParams(location.search)
    return params.get('id')
}

const getPost =  async (id) => {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
    if(!res.ok){
        throw new Error(`Post error: ${res.status}`)
    }
    return await res.json()
}

const getComments = async (id) => {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`)

    if(!res.ok){
        throw new Error(`Comments error: ${res.status}`)
    }

    return await res.json()
}

const renderPost = (post) => {
    const el = document.getElementById('post')
    el.innerHTML = `
    <h1>${post.title}</h1>
    <p>${post.body}</p>`
}


const renderComments = (comments) => {
    const el = document.getElementById('comments')
    el.innerHTML = comments.map(c => 
        `<div class="comment">
            <h4>${c.email}</h4>
            <p>${c.body}</p>
        </div>`
    ).join('')
}

const init = async () => {
    try {
        const id = getId()
        const post = await getPost(id)
        renderPost(post)

        const comments = await getComments(id)
        renderComments(comments)
    } catch(e){
        console.error(e)
        showError("Не удалось загрузить данные")
    }
}

init()