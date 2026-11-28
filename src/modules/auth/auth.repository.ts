import { pool } from "../../db"
import type { UserInterface } from "./auth.interface"

const signupUserInDB = async (payload: UserInterface) => {
    const { name, email, password, role } = payload
    const result = await pool.query(`
        INSERT INTO users (name, email, password, role)
        VALUES ($1, $2, $3, $4) RETURNING *
        `,
        [name, email, password, role]
    )
    const data = result.rows[0]
    delete data.password
    return data
}

export const authRepository = {
    signupUserInDB
}