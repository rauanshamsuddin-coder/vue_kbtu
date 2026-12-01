# Telegram Clone (Vue 3 + Pinia + Ant Design Vue)

## 1. mockapi.io (free: 1 project, 2 resources)
Add 2 resources:
- users: email, password, name
- chats: name, messages   (messages -> type Array, default [])
Put your project URL into src/actions/api.js (BASE).
Messages are stored INSIDE a chat (chat.messages), so no third resource needed.

## 2. Run
npm install
npm run dev

Login: any email + password. New email = auto-registration.
