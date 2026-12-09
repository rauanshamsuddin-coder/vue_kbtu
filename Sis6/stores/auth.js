import {defineStore} from 'pinia'

export const useAuthStore = defineStore('auth', {
    state: () => ({token: localStorage.getItem('token')}),

    getters: {
        isAuth: (state) => !!state.token,
    },

    actions: {
        login(email, password) {
            if (!email || password !== '1234') throw new Error('Неверный email или пароль (пароль: 1234)')
            this.token = 'fake-jwt-token-' + Date.now()
            localStorage.setItem('token', this.token)
        },

        logout() {
            this.token = null
            localStorage.removeItem('token')
        },
    },
})
