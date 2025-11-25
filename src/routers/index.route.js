import { Router } from "express";
import categoryRouter from "../schemas/category.schema.js";
import productRouter from "../schemas/product.schema.js";

const router = Router();
router.use('/category', categoryRouter);
router.use('/product', productRouter);

export default router;