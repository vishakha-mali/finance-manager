const express = require('express');
const cors = require('cors')
const morgan = require('morgan')
const dotenv =require('dotenv')
const colors = require('colors')
const connectDb = require('./config/connectDb')
//config env file
dotenv.config();
//express object
const app = express()
//database connection
connectDb();
//middleware
app.use(morgan('dev'))
app.use(cors())
app.use(express.json())

//routes
//user route
app.use('/api/v1/user',require('./routes/userRoute'))
//transaction route
app.use('/api/v1/transaction',require('./routes/transactionRoute'))

//adding port
const PORT =8080 || process.env.PORT

//listen the server
app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`.bgGreen);
})