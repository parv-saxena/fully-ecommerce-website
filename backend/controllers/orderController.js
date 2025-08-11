import orderModel from "../models/orderModel.js";
import userModel from '../models/userModel.js';
import razorpay from 'razorpay'
import crypto from 'crypto'

//global variable

const currency='inr';
const deliveryCharge=10

//gateway initialize
const razorpayInstance=new razorpay({
    key_id : process.env.RAZORPAY_KEY_ID,
    key_secret:process.env.RAZORPAY_KEY_SECRET,
})

// placing orders with COD method
const placeOrder = async (req, res) => {
    try {
        const { userId, items, amount, address } = req.body;
        console.log("📦 Order Body:", req.body);

        if (!amount || !address) {
            return res.json({ success: false, message: "Amount and address are required" });
        }

        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod: "COD",
            payment: false,
            date: Date.now()
        };

        const newOrder = new orderModel(orderData);
        await newOrder.save();

        // Clear user's cart after placing order
        await userModel.findByIdAndUpdate(userId, { cartData: {} });

        res.json({ success: true, message: "Order Placed" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

// placing orders with stripe method
const placeOrderStripe = async (req, res) => {
    // Stripe integration to be added later
};

// placing orders with Razorpay method
const placeOrderRazorpay = async (req, res) => {
    // Razorpay integration to be added later
    try {
        const{userId,items,amount,address}=req.body;
       

        const orderData={
            userId,
            items,
            address,
            amount,
            paymentMethod:"Razorpay",
            payment:false,
            date:Date.now()

          }
           const newOrder=new orderModel(orderData)
           await newOrder.save()

           const options={
            amount:amount*100,
            currency:currency.toUpperCase(),
            receipt:newOrder._id.toString()
           }

           await razorpayInstance.orders.create(options,(error,order)=>{
            if(error){
                console.log(error)
                return res.json({success:false,message:error})
            }
            res.json({success:true,order})
           })
    } catch (error) {
        console.log(error);
        res.json({success:false,message:error.message})
    }
};

// all orders for admin
const AllOrders = async (req, res) => {
    // Fetch all orders for admin dashboard
    try {
        const orders=await orderModel.find({})
        res.json({success:true,data:orders})
    } catch (error) {
         console.log(error);
    res.json({ success: false, message: error.message });
    }
};
const verifyRazorpay = async (req, res) => {
  try {
    const { userId, razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    // Step 1: Generate expected signature
    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest("hex");

    // Step 2: Compare signatures
    if (generatedSignature !== razorpay_signature) {
      return res.json({ success: false, message: "Signature verification failed" });
    }

    // Step 3: Fetch order from Razorpay to double-check payment status
    const orderInfo = await razorpayInstance.orders.fetch(razorpay_order_id);

    if (orderInfo.status === "paid") {
      await orderModel.findByIdAndUpdate(orderInfo.receipt, { payment: true });
      await userModel.findByIdAndUpdate(userId, { cartData: {} });

      return res.json({ success: true, message: "Payment successful" });
    } else {
      return res.json({ success: false, message: "Payment not completed" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};








// user orders (for logged-in user)
const UserOrders = async (req, res) => {
  try {
    const { userId } = req.body;
    const orders = await orderModel.find({ userId }).sort({ date: -1 }); // latest first
    res.json({ success: true, orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// update order status (admin)
const updateStatus = async (req, res) => {
    // Update order status here
    try {
        const {orderId,status}=req.body;
        await orderModel.findByIdAndUpdate(orderId,{status})
        res.json({success:true,message:"status Update"})

    } catch (error) {
         console.log(error);
    res.json({ success: false, message: error.message });
    }
};

export {
    placeOrder,
    placeOrderRazorpay,
    placeOrderStripe,
    AllOrders,
    UserOrders,
    updateStatus,
    verifyRazorpay
};
