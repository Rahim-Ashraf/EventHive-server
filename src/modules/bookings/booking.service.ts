import { validateBookingData, type BookingInterface } from "./booking.interface"
import { bookingRepository } from "./booking.repository"

const createBookingService = async (payload: BookingInterface, user_id: number) => {
    validateBookingData.parse(payload)
    const result = await bookingRepository.createBookingInDB(payload, user_id)
    return result
}


export const bookingService = {
    createBookingService
}