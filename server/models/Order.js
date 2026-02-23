import mongoose, { mongo } from "mongoose";

const orderSchema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,ref:'User'
    },
    products:[
        {

            productId:{
                type:mongoose.Schema.Types.ObjectId,ref:"Product"
            },
            quantity:{type:Number,default:1}

        }
    ],
    total:{type:Number},
    status:{type:String,default:"pending"}


},{timestamps:true})

export default mongoose.model('Order',orderSchema)