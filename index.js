// server bna rha hu express se, npm init krke express install krna hoga, npm install express
const express = require("express");     // require module syntax
require('dotenv').config();
const app = express();
const port = 4000;  // priority iski high hai

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/twitter", (req,res) => {
  res.send('some thing that you want to write');
})

app.get("/login", (req,res) => {
  res.send("<h1>you are logged in</h1>");
})

app.get("/youtube", (req,res) => {
    res.send("<h2>chai aur code</h2>");
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
});