import { validateBookingData, type BookingInterface } from "./booking.interface"
import { bookingRepository } from "./booking.repository"

const createBookingService = async (payload: BookingInterface, user_id: number) => {
    validateBookingData.parse(payload)
    const result = await bookingRepository.createBookingInDB(payload, user_id)
    return result
}
const getUserBookingService = async (user_id: number) => {
    const result = await bookingRepository.getUserBookingFromDB(user_id)
    return result
}
const cancelBookingService = async (booking_id: number, user_id: number) => {
    const result = await bookingRepository.cancelBookingInDB(booking_id, user_id)
    return result
}


export const bookingService = {
    createBookingService,
    getUserBookingService,
    cancelBookingService
}