// ВСЕ запросы к mockapi.io идут через этот файл
const BASE = 'https://6b0e6a0c9c7de9cee4062da0.mockapi.io/api/v1' // <-- вставь свой URL

async function req(path, method = 'GET', body) {
    const res = await fetch(BASE + path, {
        method,
        headers: {'Content-Type': 'application/json'},
        body: body && JSON.stringify(body),
    })
    if (res.status === 404 && method === 'GET') return [] // mockapi: пустой фильтр = 404
    if (!res.ok) throw new Error('API error ' + res.status)
    return res.json()
}

export const api = {
    get: (path) => req(path),
    post: (path, body) => req(path, 'POST', body),
    put: (path, body) => req(path, 'PUT', body),
}
