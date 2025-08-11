import 'dotenv/config'
import express, { Router } from 'express'
import cors from 'cors'

import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';
import userRouter from './routes/userRoute.js'
import productRouter from './routes/productRoute.js';
import cartRouter from './routes/cartRoute.js';
import orderRouter from './routes/orderRoute.js';

connectCloudinary(); 
//app config

const app = express();
const port = process.env.PORT || 4000;
connectDB();
connectCloudinary();

//middleware

app.use(express.json());
app.use(cors());

app.use('/api/user',userRouter);
app.use('/api/product',productRouter);
app.use('/api/cart', cartRouter);
app.use('/api/order',orderRouter)

//api endpoint

app.get('/',(req,res)=>{
    res.send("API WORKING")
})

app.listen(port,()=>console.log('Server Started on PORT :'+port)
)