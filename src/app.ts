import express from 'express'
import { authRouter } from './modules/auth/auth.route'
import errorHandler from './middleware/errorHandler'

const app = express()

// middlewares
app.use(express.json())

app.use('/api/v1/auth', authRouter)

app.get("/", (req, res) => {
    res.send("welcome to Event Hive")
})

// handling global error
app.use(errorHandler)

export default app