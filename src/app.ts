import "dotenv/config"
import express from "express"
import type { Express } from "express"


const buildServer = (): Express  => {
const server = express()

server.use(express.json())

server.get("/", (req, res) => {
    res.status(200).json({
        success: true,
    })
})

return server
}

export default buildServer