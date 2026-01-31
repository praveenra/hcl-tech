const express = require('express');
const app = express();

// this is defined and it works all over files
require('dotenv').config();
const cors = require('cors')
const dbconnect = require('./config/db')
const userRoutes = require('./routes/userRoutes')
const cookieParser = require("cookie-parser");

const PORT = process.env.PORT;

// db connect
dbconnect()

app.use(cors({origin: "http://localhost:3000", credentials: true}));
app.use(express.json())
app.use(cookieParser())

app.use('/', userRoutes)

app.listen(PORT, () =>{
  console.log(`Server started port ${PORT}`)
})
