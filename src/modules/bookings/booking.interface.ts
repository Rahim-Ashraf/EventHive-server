import * as z from "zod";

export interface BookingInterface {
    event_id: number
    tickets_booked: number
}
export const validateBookingData = z.object({
    event_id: z.number(),
    tickets_booked: z.number(),
})