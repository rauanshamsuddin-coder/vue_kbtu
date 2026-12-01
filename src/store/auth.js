import {defineStore} from 'pinia'
import {api} from '../actions/api'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        token: localStorage.getItem('token'),
        user: JSON.parse(localStorage.getItem('user') || 'null'),
    }),
    getters: {isAuth: (s) => !!s.token},
    actions: {
        async login({email, password}) {
            const users = await api.get('/users?email=' + encodeURIComponent(email))
            let user = users.find((u) => u.email === email)
            if (!user)
                user = await api.post('/users', {email, password, name: email.split('@')[0]}) // регистрация
            else if (user.password !== password) throw new Error('Wrong password')

            this.user = user
            this.token = 'token-' + user.id + '-' + Date.now() // "сервер" выдал токен
            localStorage.setItem('token', this.token)
            localStorage.setItem('user', JSON.stringify(user))
        },
        logout() {
            this.token = null
            this.user = null
            localStorage.removeItem('token')
            localStorage.removeItem('user')
        },
    },
})
