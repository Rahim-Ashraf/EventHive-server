import * as z from "zod";

export interface UserInterface {
    name: string
    email: string
    password: string
    role?: string
}
export const validateUserData = z.object({
    name: z.string(),
    email: z.string(),
    password: z.string()
})