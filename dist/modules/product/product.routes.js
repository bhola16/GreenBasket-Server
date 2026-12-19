import { Router } from "express";
import { createProduct, deleteProduct, getProductsByStore, updateProduct, } from "./product.controller.js";
const router = Router();
router.post("/", createProduct);
router.get("/store/:storeId", getProductsByStore);
router.patch("/:productId", updateProduct);
router.delete("/:productId", deleteProduct);
export default router;
//# sourceMappingURL=product.routes.js.map