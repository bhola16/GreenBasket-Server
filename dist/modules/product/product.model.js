import { ObjectId } from "mongodb";
import { db } from "../../config/db.js";
export const productCollection = db.collection("products");
export const ensureProductIndexes = async () => {
    await productCollection.createIndex({ storeId: 1 });
    await productCollection.createIndex({ managerEmail: 1 });
    await productCollection.createIndex({ status: 1 });
    await productCollection.createIndex({ category: 1 });
};
//# sourceMappingURL=product.model.js.map