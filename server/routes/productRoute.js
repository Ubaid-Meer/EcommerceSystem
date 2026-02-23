import express from  'express'
import {addProduct,deleteProduct,getOneProduct,getProducts, updateProduct} from '../controller/productCont.js'
import upload from '../middleware/upload.js'
import { verifyToken } from '../middleware/token.js'
import multer from "multer";


const router=express.Router()
router.get('/productR',(req,res)=>{
    res.send('Product Route is Running')
})
router.get('/products',getProducts)
router.post('/products',verifyToken,upload.single("image"),addProduct)
router.get('/products/:id',getOneProduct);
router.put('/products/:id',verifyToken,upload.single('image'),
updateProduct)
router.delete('/products/:id',verifyToken,deleteProduct)

export default router