import { pool } from "../../db"
import { AppError } from "../../middleware/errorHandler"
import type { UserInterface, UserLoginInterface } from "./auth.interface"
import bcrypt from "bcrypt"

const signupUserInDB = async (payload: UserInterface) => {
    const { name, email, password, role } = payload
    const result = await pool.query(`
        INSERT INTO users (name, email, password, role)
        VALUES ($1, $2, $3, COALESCE($4,'attendee')) RETURNING *
        `,
        [name, email, password, role]
    )
    const data = result.rows[0]
    delete data.password
    return data
}
const loginUserInDB = async (payload: UserLoginInterface) => {
    const { email, password } = payload
    const result = await pool.query(`
        SELECT * FROM users WHERE email = $1
        `,
        [email]
    )
    if (!result.rowCount) {
        throw new AppError("invalid email or password", 401)
    }
    const user = result.rows[0]
    const matchPass = await bcrypt.compare(password, user.password)
    if (!matchPass) {
        throw new AppError("invalid email or password", 401)
    }
    delete user.password
    delete user.created_at
    delete user.updated_at

    return user
}

export const authRepository = {
    signupUserInDB,
    loginUserInDB
}