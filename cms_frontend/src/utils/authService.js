import axios from "axios"
// const BACKEND_URL = 'http://127.0.0.1:8000'
const BACKEND_URL = 'https://course-management-system-1ql6.onrender.com'

export async function register(params) {
    try {
        const res = await axios.post(`${BACKEND_URL}/register/`, params)
        console.log(res.data)
        return res.data;
    } catch (err) {
        console.error('Registration failed', err)
        console.error("Backend Error Data:", err.response.data);
        throw err
    }
}

export async function login(params) {
    try {
        const res = await axios.post(`${BACKEND_URL}/login/`, params)
        console.log(res.data);
        return res.data;
    } catch (err) {
        console.error('Login failed', err)
        throw err
    }
}