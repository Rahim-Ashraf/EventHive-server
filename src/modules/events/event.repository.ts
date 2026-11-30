import { pool } from "../../db"
import type { EventInterface, EventUpdateInterface } from "./event.interface"

const createEventInDB = async (payload: EventInterface, organizer_id: number) => {
    const { title, description, category, date, location, total_seats, price } = payload
    const result = await pool.query(`
        INSERT INTO events (title, description, category, date, location, total_seats, price, available_seats, organizer_id)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *
        `,
        [title, description, category, date, location, total_seats, price, total_seats, organizer_id]
    )
    const data = result.rows[0]
    return data
}
const getAllEventFromDB = async () => {
    const result = await pool.query(`
        SELECT * FROM events
        ORDER BY created_at DESC
        `,)
    const data = result.rows
    return data
}
const getAllEventBySearchFromDB = async (query: string) => {
    const result = await pool.query(`
        SELECT * FROM events
        WHERE title ILIKE $1 OR description ILIKE $1
        `, [query])
    const data = result.rows
    return data
}
const getSingleEventFromDB = async (id: number) => {
    const result = await pool.query(`
        SELECT e.*, json_build_object(
        'id', o.id,
        'name', o.name,
        'email', o.email) AS organizer
        FROM events e JOIN users o ON e.organizer_id=o.id
        WHERE e.id=$1
        `, [id])

    if (result.rowCount === 0) {
        throw ({ message: "Event not found!", statusCode: 404 })
    }
    const data = result.rows[0]
    return data
}
const updateSingleEventInDB = async (payload: EventUpdateInterface, eventId: number, organizerId: number) => {
    const selectEvent = await pool.query(`
        SELECT * FROM events WHERE id=$1
        `, [eventId])
    if (selectEvent.rowCount === 0) {
        throw ({ message: "Event not found!", statusCode: 404 })
    }
    if (selectEvent.rows[0].organizer_id !== organizerId) {
        throw ({ message: "Forbidden!", statusCode: 403 })
    }

    const eventFields = Object.keys(payload)
    const eventValues = Object.values(payload)

    if (payload.total_seats) {
        const currentBooked = await pool.query(`
        SELECT COALESCE(SUM(tickets_booked),0) AS sold FROM bookings WHERE event_id=$1 AND status='confirmed'
        `, [eventId])
        if (payload.total_seats < Number(currentBooked.rows[0].sold)) {
            throw ({ message: "the new total is lower than the tickets already sold", statusCode: 400 })
        }
        eventFields.push("available_seats")
        eventValues.push(payload.total_seats - Number(currentBooked.rows[0].sold))
    }

    const fieldSet = eventFields.map((val, idx) => `${val}=$${idx + 1}`).join(', ')

    const result = await pool.query(`
        UPDATE events SET ${fieldSet}, updated_at=NOW() WHERE id=$${eventFields.length + 1} RETURNING *
        `, [...eventValues, eventId])


    const data = result.rows[0]
    return data
}
const deleteSingleEventFromDB = async (eventId: number, organizerId: number) => {
    const selectEvent = await pool.query(`
        SELECT * FROM events WHERE id=$1
        `, [eventId])
    if (selectEvent.rowCount === 0) {
        throw ({ message: "Event not found!", statusCode: 404 })
    }
    if (selectEvent.rows[0].organizer_id !== organizerId) {
        throw ({ message: "Forbidden!", statusCode: 403 })
    }

    const currentBooked = await pool.query(`
        SELECT * FROM bookings WHERE event_id=$1 AND status='confirmed'
        `, [eventId])
    if (currentBooked.rowCount) {
        throw ({ message: "event has confirmed bookings", statusCode: 400 })
    }
    const result = await pool.query(`
        DELETE FROM events WHERE id=$1
        `, [eventId])
}

export const eventRepository = {
    createEventInDB,
    getAllEventFromDB,
    getSingleEventFromDB,
    updateSingleEventInDB,
    deleteSingleEventFromDB,
    getAllEventBySearchFromDB
}