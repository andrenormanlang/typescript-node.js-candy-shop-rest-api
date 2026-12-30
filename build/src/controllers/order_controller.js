"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.store = void 0;
const express_validator_1 = require("express-validator");
const prisma_1 = __importDefault(require("../prisma"));
/**
 * Create a order
 */
const store = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const validationErrors = (0, express_validator_1.validationResult)(req);
    if (!validationErrors.isEmpty()) {
        return res.status(400).send({
            status: "fail",
            data: validationErrors.array()
        });
    }
    // Validate product IDs
    const productIds = req.body.order_items.map((item) => item.product_id);
    const existingProducts = yield prisma_1.default.product.findMany({
        where: {
            id: { in: productIds }
        }
    });
    if (existingProducts.length !== productIds.length) {
        // Some product IDs are missing from the products table
        return res.status(400).send({
            status: "fail",
            message: "One or more products in the order do not exist."
        });
    }
    // If all product IDs exist, proceed to create the order
    try {
        const order = yield prisma_1.default.order.create({
            data: {
                customer_first_name: req.body.customer_first_name,
                customer_last_name: req.body.customer_last_name,
                customer_address: req.body.customer_address,
                customer_postcode: req.body.customer_postcode,
                customer_city: req.body.customer_city,
                customer_email: req.body.customer_email,
                customer_phone: req.body.customer_phone,
                order_total: req.body.order_total,
                items: {
                    create: req.body.order_items
                }
            },
            include: { items: true }
        });
        res.status(201).send({
            status: "success",
            data: order
        });
    }
    catch (err) {
        console.log("Error thrown when creating an order %o: %o", req.body.order, err);
        res.status(500).send({ message: "Something went wrong" });
    }
});
exports.store = store;
