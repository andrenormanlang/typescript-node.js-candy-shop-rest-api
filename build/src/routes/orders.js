"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/* Handle all / order routes */
const express_1 = __importDefault(require("express"));
const order_controller_1 = require("../controllers/order_controller");
const order_rules_1 = require("../validations/order_rules");
const router = express_1.default.Router();
// Orders hold names, addresses and phone numbers, and this API has no login.
// So orders can be placed here, but not read, changed or deleted.
/**
 * POST /orders
 */
router.post('/', order_rules_1.createOrderRules, order_controller_1.store);
exports.default = router;
