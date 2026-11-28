import express from 'express'
import { authRouter } from './modules/auth/auth.route'
import errorHandler from './middleware/errorHandler'
import { eventRouter } from './modules/events/event.route'

const app = express()

// middlewares
app.use(express.json())

app.use('/api/v1/auth', authRouter)
app.use('/api/v1/events', eventRouter)

app.get("/", (req, res) => {
    res.send("welcome to Event Hive")
})

// handling global error
app.use(errorHandler)

export default app