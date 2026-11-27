import express from 'express'

const app = express()

// middlewares
app.use(express.json())

app.get("/", (req, res) => {
    res.send("welcome to Event Hive")
})


export default app