// import { verifyToken } from "../middleware/token.js";
import Order from '../models/Order.js'
import Product from '../models/Product.js'
export const order = async (req, res) => {
    try {
        const { products, total } = req.body;
        for (let item of products) {
            const product = await Product.findById(item.productId);

            if (!product) {
                return res.status(404).json({ message: "Product Not Found" })
            }
            if (product.stock < item.quantity) {
                return res.status(400).json({
                    message: `Not enough stock for ${product.name}`,
                });
            }
        }
        for (let item of products) {
            const product = await Product.findById(item.productId)
            product.stock -= item.quantity;
            await product.save();

        }


        const order = new Order({
            userId: req.user.id,
            products,
            total,
            status: 'pending',

        })
        await order.save()
        res.status(201).json(order)
    } catch (error) {
        console.log("ORDER ERROR:", error); // 👈 ADD THIS
        return res.status(500).json({ error: error.message });
    }
}

// controller/orderCont.js
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id })
    .populate('products.productId','name price image');
    
    res.json(orders);
  } catch (error) {
    console.log("GET MY ORDERS ERROR:", error);
    res.status(500).json({ message:'Failed To Get Order History'});
  }
};
export const getAllOrders = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({ message: "Admin only" });
    }
    const orders = await Order.find().populate("userId", "name email");
    res.json(orders);
  } catch (error) {
    console.log("GET ALL ORDERS ERROR:", error);
    res.status(500).json({message:'Failed To Get Order'});
  }
};


export const updateOrderStatus = async (req, res) => {
   
   try {
    
       if (req.user.role !== 'admin') {
           return res.status(403).json({ message: "Admin only" });
           
        }
        const {status}=req.body;
        const order = await Order.findByIdAndUpdate(req.params.id,{status},{new:true});
        if (!order) return res.status(404).json({ message: "Order Not Found" })
            // order.status = req.body.status;
        await order.save()
        res.json(order)
    } catch (error) {
      console.log('upadate Status Error',error)
      res.status(500).json({error:error.message})
    }
}