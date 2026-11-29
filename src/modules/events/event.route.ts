import { Router } from "express";
import { eventController } from "./event.controller";
import auth from "../../middleware/auth";

const router = Router()

router.post('/', auth('organizer'), eventController.createEvent)
router.get('/', eventController.getAllEvent)
router.get('/:id', eventController.getSingleEvent)
router.patch('/:id', auth('organizer'), eventController.updateSingleEvent)
router.delete('/:id', auth('organizer'), eventController.deleteSingleEvent)

export const eventRouter = router