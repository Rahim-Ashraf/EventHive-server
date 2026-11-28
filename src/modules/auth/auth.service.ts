import { validateUserData, type UserInterface } from "./auth.interface"
import bcrypt from "bcrypt"
import { authRepository } from "./auth.repository"


const signupUser = async (payload: UserInterface) => {
    validateUserData.parse(payload);
    payload.password = await bcrypt.hash(payload.password, 12)
    const result = await authRepository.signupUserInDB(payload)
    return result
}
const loginUser = async (payload: UserInterface) => {
    validateUserData.parse(payload);
    payload.password = await bcrypt.hash(payload.password, 12)
    const result = await authRepository.signupUserInDB(payload)
    return result
}


export const authService = {
    signupUser,
    loginUser
}