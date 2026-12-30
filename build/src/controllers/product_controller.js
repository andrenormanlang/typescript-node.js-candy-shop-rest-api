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
exports.show = exports.index = void 0;
/**
 * Products Template
 */
const debug_1 = __importDefault(require("debug"));
const prisma_1 = __importDefault(require("../prisma"));
// Create a new debug instance
const debug = (0, debug_1.default)('prisma-bortakvall:product_controller');
/**
 * Get all products
 */
const index = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const products = yield prisma_1.default.product.findMany();
        res.send({
            status: "success",
            data: products,
        });
    }
    catch (err) {
        console.log("Error thrown when finding products with id %o: %o", err);
        res.status(500).send({ status: "error", message: "Something went wrong" });
    }
});
exports.index = index;
/**
 * Get a single product
 */
const show = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const productId = Number(req.params.productId);
    try {
        const product = yield prisma_1.default.product.findUniqueOrThrow({
            where: {
                id: productId,
            }
        });
        res.send({
            status: "success",
            data: product,
        });
    }
    catch (err) {
        debug("Error thrown when finding product with id %o: %o", req.params.productId, err);
        console.error(err);
        res.status(404).send({
            error: "Not found."
        });
    }
});
exports.show = show;
