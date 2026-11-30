import { validateUserData, validateUserLoginData, type UserInterface, type UserLoginInterface } from "./auth.interface"
import bcrypt from "bcrypt"
import { authRepository } from "./auth.repository"
import jwt from "jsonwebtoken"
import config from "../../config"


const signupUser = async (payload: UserInterface) => {
    validateUserData.parse(payload)
    payload.password = await bcrypt.hash(payload.password, 12)
    const result = await authRepository.signupUserInDB(payload)
    return result
}

const loginUser = async (payload: UserLoginInterface) => {
    validateUserLoginData.parse(payload)
    const user = await authRepository.loginUserInDB(payload)

    const jwtPayload = { id: user.id, role: user.role, }
    const token = jwt.sign(jwtPayload, config.jwt_secret, { expiresIn: config.jwt_expires_in as any })


    const data = {
        token: token,
        user
    }
    return data
}


export const authService = {
    signupUser,
    loginUser
}