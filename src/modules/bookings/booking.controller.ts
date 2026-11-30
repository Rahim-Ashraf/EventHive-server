import type { Request, Response } from "express";
import { bookingService } from "./booking.service";

const createBooking = async (req: Request, res: Response) => {
    const user_id = req.user?.id
    const result = await bookingService.createBookingService(req.body, user_id)
    res.status(201).json({
        "success": true,
        "message": "Tickets booked successfully",
        "data": result
    })
}
const getUserBooking = async (req: Request, res: Response) => {
    const user_id = req.user?.id
    const result = await bookingService.getUserBookingService(user_id)
    res.status(200).json({
        "success": true,
        "message": "Bookings retrieved successfully",
        "data": result
    })
}
const cancelBooking = async (req: Request, res: Response) => {
    const booking_id = Number(req.params.id)
    const user_id = req.user?.id
    const result = await bookingService.cancelBookingService(booking_id, user_id)
    res.status(200).json({
        "success": true,
        "message": "Booking cancelled successfully",
        "data": result
    })
}


export const bookingController = {
    createBooking,
    getUserBooking,
    cancelBooking
}