import * as z from "zod";

export interface UserInterface {
    name: string
    email: string
    password: string
    role?: string
}
export interface UserLoginInterface {
    email: string
    password: string
}
export const validateUserData = z.object({
    name: z.string(),
    email: z.string(),
    password: z.string(),
    role: z.enum(["attendee", "organizer"]).optional()
})
export const validateUserLoginData = z.object({
    email: z.string(),
    password: z.string()
})