/* Handle all / order routes */
import express from "express";
import { store } from "../controllers/order_controller";
import { createOrderRules } from "../validations/order_rules";

const router = express.Router();

// Orders hold names, addresses and phone numbers, and this API has no login.
// So orders can be placed here, but not read, changed or deleted.

/**
 * POST /orders
 */
router.post('/',createOrderRules , store)

export default router;
