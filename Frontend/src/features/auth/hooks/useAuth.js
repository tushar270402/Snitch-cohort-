import { useDispatch } from "react-redux"
import { register, login } from "../service/auth.api"
import { setUser } from "../state/auth.slice"

export const useAuth = () => {
    const dispatch = useDispatch()

    async function handleRegister({ email, password, contact, fullname, isSeller = false }) {
        const data = await register({ email, password, contact, fullname, isSeller })
        console.log(data)
        dispatch(setUser(data.user))
        return data.user
    }

    async function handleLogin({ email, password }) {
        const data = await login({ email, password })
        console.log(data)
        dispatch(setUser(data.user))
        return data.user
    }

    return { handleRegister, handleLogin }
}