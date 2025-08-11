import express from 'express'
import {placeOrder,placeOrderRazorpay,placeOrderStripe,AllOrders,UserOrders,updateStatus} from '../controllers/orderController.js'
import adminAuth from '../middleware/adminAuth.js'
import authUser from '../middleware/auth.js'
import { verifyRazorpay } from '../controllers/orderController.js';

import jwt from 'jsonwebtoken';
const { verify } = jwt;

const orderRouter= express.Router()

//Admin Features
orderRouter.post('/list',adminAuth,AllOrders)
orderRouter.post('/status',adminAuth,updateStatus);

//payment Features

orderRouter.post('/place',authUser,placeOrder)
orderRouter.post('/stripe',authUser,placeOrderStripe)
orderRouter.post('/razorpay',authUser,placeOrderRazorpay)

//user feature

// verify payment

orderRouter.post('/verifyRazorpay',authUser,verifyRazorpay)

orderRouter.post('/userorders',authUser,UserOrders)

export default orderRouter;