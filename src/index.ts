import "dotenv/config";
import app from "./app.js";
import { client } from "./config/db.js";

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await client.connect();

    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
      console.log(`Server running on ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
}

startServer();
