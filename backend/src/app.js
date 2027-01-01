import express from 'express';
import {createServer} from 'node:http';

import {Server} from 'socket.io';

import mongoose from 'mongoose';
import cors from 'cors';

const app = express();
const server = createServer(app);
const io = new Server(server);

import dotenv from "dotenv";

dotenv.config();

app.set("port", process.env.PORT || 3000);

app.get('/',(req,res)=>{
    return res.json({"hello":"world"})
});

const start = async () =>{
    const connection = await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected successfully");
    server.listen(app.get("port"),()=>{
        console.log("Server is running on port " + app.get("port"));
    });
}

start();