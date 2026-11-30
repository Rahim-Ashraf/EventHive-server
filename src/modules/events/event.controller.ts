import type { Request, Response } from "express";
import { eventService } from "./event.service";
import { AppError } from "../../middleware/errorHandler";

const createEvent = async (req: Request, res: Response) => {
    const result = await eventService.createEventService(req.body, req.user?.id)
    res.status(201).json({
        "success": true,
        "message": "Event created successfully",
        "data": result
    })
}
const getAllEvent = async (req: Request, res: Response) => {
    if (typeof req.query.search === 'string') {
        const result = await eventService.getAllEventBySearchService(req.query.search)
        res.status(200).json({
            "success": true,
            "message": "Events retrieved successfully",
            "data": result
        })
    }
    else {
        const result = await eventService.getAllEventService()
        res.status(200).json({
            "success": true,
            "message": "Events retrieved successfully",
            "data": result
        })
    }
}
const getSingleEvent = async (req: Request, res: Response) => {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
        throw new AppError('Invalid id', 400)
    }
    const result = await eventService.getSingleEventService(id)
    res.status(200).json({
        "success": true,
        "message": "Event retrieved successfully",
        "data": result
    })
}
const updateSingleEvent = async (req: Request, res: Response) => {
    const eventId = Number(req.params.id)
    const organizerId = req.user?.id
    if (!Number.isInteger(eventId)) {
        throw new AppError('Invalid Event id', 400)
    }
    const result = await eventService.updateSingleEventService(req.body, eventId, organizerId)
    res.status(200).json({
        "success": true,
        "message": "Event updated successfully",
        "data": result
    })
}
const deleteSingleEvent = async (req: Request, res: Response) => {
    const eventId = Number(req.params.id)
    const organizerId = req.user?.id
    if (!Number.isInteger(eventId)) {
        throw new AppError('Invalid Event id', 400)
    }
    const result = await eventService.deleteSingleEventService(eventId, organizerId)
    res.status(200).json({
        "success": true,
        "message": "Event deleted successfully",
        "data": null
    })
}

export const eventController = {
    createEvent,
    getAllEvent,
    getSingleEvent,
    updateSingleEvent,
    deleteSingleEvent
}