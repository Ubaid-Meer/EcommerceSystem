import User from '../models/User.js'
import Product from '../models/Product.js'
import Order from '../models/Order.js'


export const getAdminStats = async (req, res) => {

    try {
        if (!req.user || req.user.role !== 'admin') {
            return res.status(403).json({ message: "Admin Only" })

        }
        const totalUsers = await User.countDocuments()
        const totalOrders = await Order.countDocuments();
        const pendingOrder = await Order.countDocuments({ status: 'pending' })
        const shippedOrder= await Order.countDocuments({status:'shipped'})
        const deliveredOrder = await Order.countDocuments({ status: 'delivered' })

        const revenueData = await Order.aggregate([
            { $match: { status: 'delivered' } },
            {
                $group: {
                    _id: null,
                    totalRevenue: { $sum: '$total' }
                }
            }
        ]);
        const totalRevenue = revenueData[0]?.totalRevenue || 0;
        res.json({
            totalUsers,
            totalOrders,
            pendingOrder,
            shippedOrder,
            deliveredOrder,
            totalRevenue
        });

    } catch (error) {
        console.log("ADMIN STATS ERROR:", error);
        res.status(500).json({ error: error.message });
    }

}
export const getPendingsOrdersCount=async(req,res)=>{
    try { 
        
        const count=await Order.countDocuments({status:'pending'});
        console.log("Pending:", count);
        res.json({count})
    } catch (error) {
            res.status(500).json({ message:' Admin Stats Failed To load '});

    }
}