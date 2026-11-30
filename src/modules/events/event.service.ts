import { validateEventData, validateEventUpdateData, type EventInterface, type EventUpdateInterface } from "./event.interface"
import { eventRepository } from "./event.repository"


const createEventService = async (payload: EventInterface, organizer_id: number) => {
    validateEventData.parse(payload)
    const result = await eventRepository.createEventInDB(payload, organizer_id)
    return result
}
const getAllEventService = async () => {
    const result = await eventRepository.getAllEventFromDB()
    return result
}
const getAllEventBySearchService = async (query: string) => {
    const result = await eventRepository.getAllEventBySearchFromDB('%' + query + '%')
    return result
}
const getSingleEventService = async (id: number) => {
    const result = await eventRepository.getSingleEventFromDB(id)
    return result
}
const updateSingleEventService = async (payload: EventUpdateInterface, eventId: number, organizerId: number) => {
    validateEventUpdateData.parse(payload)
    const result = await eventRepository.updateSingleEventInDB(payload, eventId, organizerId)
    return result
}
const deleteSingleEventService = async (eventId: number, organizerId: number) => {
    await eventRepository.deleteSingleEventFromDB(eventId, organizerId)
}

export const eventService = {
    createEventService,
    getAllEventService,
    getAllEventBySearchService,
    getSingleEventService,
    updateSingleEventService,
    deleteSingleEventService
}