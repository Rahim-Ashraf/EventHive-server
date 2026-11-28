import type { NextFunction, Request, Response } from "express"
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config";
import { pool } from "../db";

export default (...role: string[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const authorization = req.headers.authorization
            if (!authorization) {
                return res.status(401).json({
                    success: false,
                    message: "Unauthorized access!!",
                })
            }
            const splitToken = authorization.split(' ')
            let token = authorization
            if (splitToken.length > 1) {
                token = splitToken[1] as string
            }
            const decode = jwt.verify(token, config.jwt_secret) as JwtPayload

            const user = await pool.query(`
                SELECT * FROM users WHERE email=$1
                `,
                [decode.email]
            )
            if (user.rowCount === 0) {
                return res.status(404).json({
                    success: false,
                    message: "User not found!"
                });
            }
            if (role.length > 0 && !role.includes(user.rows[0].role)) {
                return res.status(403).json({
                    success: false,
                    message: "Forbidden!"
                });
            }
            req.user = decode

            next()
        } catch (error) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized access!!",
            })
        }
    }
}