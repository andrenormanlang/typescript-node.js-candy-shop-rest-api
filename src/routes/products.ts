/* Handle all / products routes */
import express from 'express'
import {index, show} from '../controllers/product_controller'

const router = express.Router()

// Read only: this API has no login, so products are changed in the database.

/**
 * GET /products
 */
router.get('/', index)

/**
 * GET /products/:productId
 */
router.get('/:productId', show)

export default router

