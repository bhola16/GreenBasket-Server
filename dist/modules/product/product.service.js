import { ObjectId } from "mongodb";
import { productCollection, } from "./product.model.js";
const getProductStatus = (stock) => stock > 0 ? "available" : "unavailable";
export const createProduct = async (data) => {
    if (!ObjectId.isValid(data.storeId)) {
        throw new Error("Invalid store ID.");
    }
    const now = new Date();
    const product = {
        storeId: new ObjectId(data.storeId),
        storeName: data.storeName.trim(),
        managerEmail: data.managerEmail.trim().toLowerCase(),
        name: data.name.trim(),
        description: data.description.trim(),
        imageUrl: data.imageUrl.trim(),
        category: data.category.trim(),
        price: data.price,
        unit: data.unit.trim(),
        discount: data.discount,
        stock: data.stock,
        status: getProductStatus(data.stock),
        createdAt: now,
        updatedAt: now,
    };
    const result = await productCollection.insertOne(product);
    return {
        ...product,
        _id: result.insertedId,
    };
};
export const getProductsByStore = async (storeId) => {
    if (!ObjectId.isValid(storeId)) {
        throw new Error("Invalid store ID.");
    }
    return productCollection
        .find({ storeId: new ObjectId(storeId) })
        .sort({ createdAt: -1 })
        .toArray();
};
export const updateProduct = async (productId, data) => {
    if (!ObjectId.isValid(productId)) {
        throw new Error("Invalid product ID.");
    }
    const result = await productCollection.findOneAndUpdate({ _id: new ObjectId(productId) }, {
        $set: {
            name: data.name.trim(),
            description: data.description.trim(),
            imageUrl: data.imageUrl.trim(),
            category: data.category.trim(),
            price: data.price,
            unit: data.unit.trim(),
            discount: data.discount,
            stock: data.stock,
            status: getProductStatus(data.stock),
            updatedAt: new Date(),
        },
    }, { returnDocument: "after" });
    return result;
};
export const deleteProduct = async (productId) => {
    if (!ObjectId.isValid(productId)) {
        throw new Error("Invalid product ID.");
    }
    const result = await productCollection.deleteOne({
        _id: new ObjectId(productId),
    });
    return result.deletedCount > 0;
};
//# sourceMappingURL=product.service.js.map