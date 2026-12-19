import { ObjectId, type Collection } from "mongodb";
import { db } from "../../config/db.js";

export type ProductStatus = "available" | "unavailable";

export interface Product {
  _id?: ObjectId;
  storeId: ObjectId;
  storeName: string;
  managerEmail: string;
  name: string;
  description: string;
  imageUrl: string;
  category: string;
  price: number;
  unit: string;
  discount: number;
  stock: number;
  status: ProductStatus;
  createdAt: Date;
  updatedAt: Date;
}

export const productCollection: Collection<Product> =
  db.collection<Product>("products");

export const ensureProductIndexes = async () => {
  await productCollection.createIndex({ storeId: 1 });
  await productCollection.createIndex({ managerEmail: 1 });
  await productCollection.createIndex({ status: 1 });
  await productCollection.createIndex({ category: 1 });
};
