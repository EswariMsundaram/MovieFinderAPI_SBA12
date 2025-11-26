
const express=require('express')
// const morgan=require('morgan')


//Set up all variables in the .env file
require('dotenv').config()

const PORT=3001 

const app=express() //express application instance


//========Middlewares======

// app.use(morgan('dev')) //logger
app.use(express.json()) //body parser

//==========Routes=========

// app.use('/api/user',require('./routes/userRoutes'))
app.use('/api',require('./routes/movieRoutes'))

//Use this route to setup the API documentation
app.get('/',(req,res)=>{
    res.send('Welcome to my API!')
})


app.listen(PORT,()=>{
    console.log(`Server running on port: ${PORT}`)
})