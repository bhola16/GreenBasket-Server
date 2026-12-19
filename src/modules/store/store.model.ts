import { ObjectId, type Collection } from "mongodb";
import { db } from "../../config/db.js";

export type StoreStatus = "pending" | "approved" | "rejected";

export interface Store {
  _id?: ObjectId;
  storeName: string;
  managerEmail: string;
  description: string;
  address: string;
  phone: string;
  status: StoreStatus;
  rejectionReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

export const storeCollection: Collection<Store> =
  db.collection<Store>("stores");

// Better Auth user collection
export const userCollection = db.collection("user");

export const ensureStoreIndexes = async () => {
  const indexes = await storeCollection.indexes();

  const oldManagerIndex = indexes.find(
    (index) => index.name === "managerEmail_1",
  );

  if (oldManagerIndex && !oldManagerIndex.partialFilterExpression) {
    await storeCollection.dropIndex("managerEmail_1");
  }

  await storeCollection.createIndex(
    { managerEmail: 1 },
    {
      unique: true,
      partialFilterExpression: {
        managerEmail: { $type: "string" },
      },
    },
  );

  await storeCollection.createIndex({ status: 1 });
};