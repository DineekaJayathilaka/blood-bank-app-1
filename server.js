const express = require("express");
const dotenv = require('dotenv');
const colors = require('colors');
const morgan = require('morgan');
const cors = require('cors');
const connectDB = require("./config/db");
//dot config
dotenv.config();

//mongoDB connection
connectDB();


const app = express();

app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

//rout
//1 test route

app.use("/api/v1/test",require("./routes/testRoutes"));
app.use("/api/v1/auth",require("./routes/authRoutes"));
app.use("/api/v1/contact", require("./routes/contactRoutes"));


const PORT = process.env.PORT || 8080;

app.listen(PORT,() => { 
    console.log(`Node server running in ${process.env.NODE_ENV || "development"} mode on port ${PORT}`
    .bgBlue.white);
});