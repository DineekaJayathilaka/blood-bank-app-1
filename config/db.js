const mongoose = require('mongoose');
const color = require('colors');

const connectDB = async () =>{
    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log(`Connected to MongoDB database: ${mongoose.connection.host}`.bgGreen.white)

    }catch(error){
        console.log(`mongodb database error ${error}`.bgRed.white)

    }

}

module.exports = connectDB