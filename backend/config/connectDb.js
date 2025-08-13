const mongoose = require('mongoose')
const colors = require('colors')
require('dotenv').config(); 

const url = process.env.MONGO_URL;

if (!url) {
    throw new Error("MongoDB URI is undefined. Check your .env file and variable name.");
}

const connectDb = async () =>{
    try{
        await mongoose.connect(url)
        console.log(`Server Running on ${mongoose.connection.host}`.bgGreen);
    }catch(error){
        console.log(`${error}`.bgRed);
    }
}

module.exports = connectDb;