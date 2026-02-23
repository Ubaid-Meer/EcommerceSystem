import express from 'express'
import { verifyToken } from '../middleware/token.js'
import { getAdminStats, getPendingsOrdersCount } from '../controller/adminCont.js'

const router = express.Router()


router.get('/admin/stats',verifyToken,getAdminStats)
router.get('/admin/pending-count',verifyToken,getPendingsOrdersCount)

export default router