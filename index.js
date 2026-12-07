
import express from "express"
import dotenv from "dotenv/config"

import morgan from "morgan"
const app = express()

//mid
app.use(morgan("tiny"))

function serverOn() {

    try{

        app.listen(process.env.URL_PORT)
        console.log("server started")

    } catch(error) {

        console.log(error)

    }
}

serverOn()