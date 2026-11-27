import express from 'express'

const app = express()

app.get("/", (req, res) => {
    res.send("welcome to Event Hive")
})


export default app