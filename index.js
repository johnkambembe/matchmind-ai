
import express from "express"
import dotenv from "dotenv/config"

const app = express()

function serverOn() {

    try{

        app.listen(process.env.URL_PORT)
        console.log("server started")

    } catch(error) {

        console.log(error)

    }
}

serverOn()