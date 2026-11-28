import type { NextFunction, Request, Response } from "express"
import * as z from "zod";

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
            error: error
        });
    }
    if (error.message === "invalid email or password") {
        return res.status(401).json({
            success: false,
            message: error.message
        });
    }
    return res.status(500).json({
        success: false,
        message: "Internal Server Error",
        error: error?.message
    });
}