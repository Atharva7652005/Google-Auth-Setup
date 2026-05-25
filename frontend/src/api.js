import axios from 'axios'

const api = axios.create({
    baseURL: 'http://localhost:3000'
})

export const googleAuth = (code) => {
    return api.post('/auth/google', { code });
}