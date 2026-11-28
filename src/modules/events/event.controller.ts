import type { Request, Response } from "express";
import { eventService } from "./event.service";

const createEvent = async (req: Request, res: Response) => {
    const result = await eventService.createEventService(req.body, req.user?.id)
    res.status(201).json({
        "success": true,
        "message": "Event created successfully",
        "data": result
    })
}
const getAllEvent = async (req: Request, res: Response) => {
    const result = await eventService.getAllEventService()
    res.status(200).json({
        "success": true,
        "message": "Events retrieved successfully",
        "data": result
    })
}
const getSingleEvent = async (req: Request, res: Response) => {
    const id = Number(req.params.id)
    if (!id) {
        throw ({ statusCode: 400, message: 'Invalid id' })
    }
    const result = await eventService.getSingleEventService(id)
    res.status(200).json({
        "success": true,
        "message": "Event retrieved successfully",
        "data": result
    })
}

export const eventController = {
    createEvent,
    getAllEvent,
    getSingleEvent
}