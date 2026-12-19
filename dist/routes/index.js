import { Router } from "express";
import productRoutes from "../modules/product/product.routes.js";
import storeRoutes from "../modules/store/store.routes.js";
const router = Router();
router.use("/stores", storeRoutes);
router.use("/products", productRoutes);
export default router;
//# sourceMappingURL=index.js.map