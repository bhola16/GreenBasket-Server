import { MongoClient } from "mongodb";
const uri = process.env.MONGODB_URI;
if (!uri) {
    throw new Error("MONGODB_URI is not configured.");
}
export const client = new MongoClient(uri);
export const db = client.db("green-Basket");
//# sourceMappingURL=db.js.map