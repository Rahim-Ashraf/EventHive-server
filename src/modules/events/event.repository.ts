import { pool } from "../../db"
import type { EventInterface } from "./event.interface"

const createEventInDB = async (payload: EventInterface, organizer_id: number) => {
    const { title, description, category, date, location, total_seats, price } = payload
    const result = await pool.query(`
        INSERT INTO events (title, description, category, date, location, total_seats, price, available_seats, organizer_id)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *
        `,
        [title, description, category, date, location, total_seats, price, total_seats, organizer_id]
    )
    const data = result.rows[0]
    delete data.password
    return data
}
const getAllEventFromDB = async () => {
    const result = await pool.query(`
        SELECT * FROM events
        `,)
    const data = result.rows
    return data
}
const getSingleEventFromDB = async (id: number) => {
    const result = await pool.query(`
        SELECT * FROM events WHERE id=$1
        `, [id])

    if (result.rowCount === 0) {
        throw ({ message: "Event not found!", statusCode: 404 })
    }
    const data = result.rows[0]
    return data
}

export const eventRepository = {
    createEventInDB,
    getAllEventFromDB,
    getSingleEventFromDB
}