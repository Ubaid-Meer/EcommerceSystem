import express from  'express'
import {registerUser,loginUser} from '../controller/userCont.js'

const router=express.Router()

router.get('/',(req,res)=>{
    res.send('E-commerce App is Running status:200')
})
router.post('/register',registerUser)
router.post('/login',loginUser)

export default router