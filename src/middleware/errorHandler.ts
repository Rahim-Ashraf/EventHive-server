import type { NextFunction, Request, Response } from "express"
import * as z from "zod";

export class AppError extends Error {
    statusCode: number;
    constructor(message: string, statusCode: number) {
        super(message)
        this.statusCode = statusCode
    }
}

export default (error: any, req: Request, res: Response, next: NextFunction) => {
    if (error instanceof z.ZodError) {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            error: error.issues
        });
    }
    if (error.code === "23505") {
        return res.status(409).json({
            success: false,
            message: "Email already exists",
            error: error?.message
        });
    }
    if (error instanceof AppError) {
        return res.status(error.statusCode).json({
            success: false,
            message: error.message,
            errors: error
        });
    }
    return res.status(500).json({
        success: false,
        message: "Internal Server Error",
        error: error?.message
    });
}