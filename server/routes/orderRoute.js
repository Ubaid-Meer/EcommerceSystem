import express from 'express'
import { order, updateOrderStatus, getMyOrders, getAllOrders } from '../controller/orderCont.js'
import { verifyToken } from '../middleware/token.js'


const router = express.Router()


router.get('/my-orders', verifyToken, getMyOrders)
router.post('/', verifyToken, order)
router.get('/', verifyToken, getAllOrders)
router.put('/:id', verifyToken, updateOrderStatus)

export default router