"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/* Handle all / products routes */
const express_1 = __importDefault(require("express"));
const product_controller_1 = require("../controllers/product_controller");
const router = express_1.default.Router();
// Read only: this API has no login, so products are changed in the database.
/**
 * GET /products
 */
router.get('/', product_controller_1.index);
/**
 * GET /products/:productId
 */
router.get('/:productId', product_controller_1.show);
exports.default = router;
