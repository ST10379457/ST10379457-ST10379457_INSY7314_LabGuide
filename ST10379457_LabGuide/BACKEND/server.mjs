//console.log('APDS makes me cry!')
//import http from "http";
//import express from "express";
import https from "https";
import http from "http";
import fs from "fs";
import posts from "./routes/post.mjs";
import users from "./routes/user.mjs";
import express from "express"
import cors from "cors"
//import { Console } from "console";
//import app from "./app.mjs"

//set the port
const PORT = 3001;
const app = express();

const options = {
    key: fs.readFileSync('keys/privatekey.pem'),
    cert: fs.readFileSync('keys/certificate.pem')
}

app.use(cors());
app.use(express.json());

app.use((reg, res, next)=>{
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', '*');
    res.setHeader('Access-Control-Allow-Methods', '*');
    next();
})

app.use("/post", posts);
app.route("/post", posts);
app.use("/user", users);
app.route("user", users);

let server = https.createServer(options, app);
console.log(PORT);
server.listen(PORT);

/*
app.use("/post",posts);
app.route("/post",posts);
app.use("/user",users);
app.route("/user",users);

let server = https .createServer(urlToHttpOptions, app)
Console.log(PORT)
server.listen(PORT);

/*
const server = https.createServer({
    key: fs.readFileSync('keys/privatekey.pem'),
    cert: fs.readFileSync('keys/certificate.pem')
})

/*
//setup the app
const app = express();

app.use(express.json());

app.get('/',(req, res)=>{
    res.send("I am finally figuring this out, no more crying")
})

//start the Express server
app.listen(PORT);
*/

/*
//start the server
const server = http.createServer((req,res)=>{
    res.end("I am crying because my server is working")
})

server.listen(PORT)
*/
