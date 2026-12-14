import axios from "axios"

const authApiInstance = axios.create({
    baseURL: "/api/auth",
    withCredentials: true
})

export async function register({ email, password, contact, fullname, isSeller }) {
    const response = await authApiInstance.post("/register", { email, password, contact, fullname, isSeller })
    console.log(response)
    return response.data
}

export async function login({ email, password }) {
    const response = await authApiInstance.post("/login", { email, password })
    console.log(response)
    return response.data
}