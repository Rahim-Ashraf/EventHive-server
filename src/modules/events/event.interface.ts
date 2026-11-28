import * as z from "zod";

export interface EventInterface {
    title: string
    description: string
    category: string
    date: string
    location: string
    total_seats: number
    price: number
}
export const validateEventData = z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    date: z.string(),
    location: z.string(),
    total_seats: z.number().nonnegative(),
    price: z.number().nonnegative(),
})