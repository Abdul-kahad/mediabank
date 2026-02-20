const express = require('express')
const dotenv = require("dotenv")
dotenv.config()
const dbConnection = require("./config/db")
const router = require('./routes/uploadMediaRoutes')

dbConnection()

const PORT = process.env.PORT

const app = express()

app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.use('/api/upload', router)

app.listen(PORT, () => console.log(`Server running on port ${PORT}`))