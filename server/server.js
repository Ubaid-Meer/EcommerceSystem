import dotenv from 'dotenv'
import express from "express";
import cors from 'cors'
import {connectDB} from './configuration/db.js'
import userRoute from './routes/authRoute.js'
import productRoute from './routes/productRoute.js'
import orderRoute from './routes/orderRoute.js'
import stateRoute from './routes/stateRoute.js'

dotenv.config()
connectDB()
const PORT=process.env.PORT || 5000;
const app=express()

app.use(cors({
    origin:'http://localhost:5173',//Front end URL
    credentials:true
}))
app.use(express.json());
app.use('/uploads',express.static('uploads'))
app.get('/',(req,res)=>{
    res.send('E-commerce App is Running status:200')
})
app.use('/api/auth',userRoute)
app.use('/api',productRoute)
app.use('/api/orders',orderRoute)
app.use('/api',stateRoute)

app.listen(PORT,()=>
    console.log(`App Running on http://localhost:${PORT}`)
    )