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
export interface EventUpdateInterface {
    title?: string
    description?: string
    category?: string
    date?: string
    location?: string
    total_seats?: number
    price?: number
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
export const validateEventUpdateData = z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    category: z.string().optional(),
    date: z.string().optional(),
    location: z.string().optional(),
    total_seats: z.number().nonnegative().optional(),
    price: z.number().nonnegative().optional(),
}).refine((val) => Object.keys(val).length > 0)