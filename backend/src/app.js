import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";

import {createServer} from "node:http";
import {Server} from "socket.io";
import { connectToSocket } from "./controllers/socketManager.js";

import cors from "cors";

import usersroutes from "./routes/usersroutes.js";

const app = express();
const server = createServer(app);
const io = connectToSocket(server);



app.set("port",(process.env.PORT || 8000))
app.use(cors());
app.use(express.json({limit:"40kb"}));
app.use(express.urlencoded({limit:"40kb",extended:true}));

app.use("/api/v1/users",usersroutes);


const start = async()=>{
    const connectionDb = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MONGO Connected DB Host:${connectionDb.connection.host}`);
    server.listen(app.get("port"),()=>{
        console.log("Listening on port 8000");
    })
}
start();