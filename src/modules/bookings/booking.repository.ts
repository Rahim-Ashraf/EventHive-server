import { pool } from "../../db"
import type { BookingInterface } from "./booking.interface"

const createBookingInDB = async (payload: BookingInterface, user_id: number) => {
    const { event_id, tickets_booked } = payload
    const findEvent = await pool.query(`
        SELECT * FROM events WHERE id=$1
        `, [event_id])

    if (findEvent.rowCount === 0) {
        throw ({ message: "Event not found!", statusCode: 404 })
    }
    if (findEvent.rows[0].organizer_id === user_id) {
        throw ({ message: "Forbidden!", statusCode: 403 })
    }
    const now = new Date()
    if (findEvent.rows[0].date < now) {
        throw ({ message: "event already passed", statusCode: 400 })
    }
    if (findEvent.rows[0].available_seats < tickets_booked) {
        throw ({ message: " Insufficient seats", statusCode: 400 })
    }

    const result = await pool.query(`
        INSERT INTO bookings (event_id, tickets_booked, attendee_id, total_price)
        VALUES ($1, $2, $3, $4) RETURNING *
        `,
        [event_id, tickets_booked, user_id, findEvent.rows[0].price * tickets_booked]
    )
    await pool.query(`
        UPDATE events SET
        available_seats=available_seats-$1, updated_at=NOW()
        WHERE id=$2
        `,
        [tickets_booked, event_id]
    )
    const data = result.rows[0]
    return data
}
const getUserBookingFromDB = async (user_id: number) => {
    const result = await pool.query(`
        SELECT b.id,
        json_build_object('id', e.id,
        'title', e.title,
        'date', e.date,
        'location', e.location)
        AS event,
        b.tickets_booked, b.total_price, b.status, b.created_at
        FROM bookings b
        LEFT JOIN events e ON b.event_id=e.id
        WHERE b.attendee_id=$1
        ORDER BY b.created_at DESC
        `, [user_id])
    const data = result.rows
    return data
}
const cancelBookingInDB = async (booking_id: number, user_id: number) => {
    const findBooking = await pool.query(`
        SELECT * FROM bookings WHERE id=$1
        `, [booking_id])
    if (!findBooking.rowCount) {
        throw ({ message: "Booking not found!", statusCode: 404 })
    }
    if (findBooking.rows[0].attendee_id !== user_id) {
        throw ({ message: "Forbidden!", statusCode: 403 })
    }
    if (findBooking.rows[0].status === 'cancelled') {
        throw ({ message: "Booking already cancelled.", statusCode: 409 })
    }
    const now = new Date()
    if (findBooking.rows[0].date < now) {
        throw ({ message: "event already passed.", statusCode: 400 })
    }

    const result = await pool.query(`
        UPDATE bookings SET status='cancelled', updated_at=NOW() WHERE id=$1 RETURNING *
        `, [booking_id])
    await pool.query(`
        UPDATE events SET available_seats=available_seats + $1 WHERE id=$2
        `, [findBooking.rows[0].tickets_booked, findBooking.rows[0].event_id])
    const data = result.rows[0]

    return data
}


export const bookingRepository = {
    createBookingInDB,
    getUserBookingFromDB,
    cancelBookingInDB
}