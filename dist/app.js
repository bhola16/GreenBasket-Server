import express from "express";
import cors from "cors";
import routes from "./routes/index.js";
const app = express();
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
}));
// Better Auth routes (before express.json)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api", routes);
// Health check
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "GreenBasket API is running",
    });
});
export default app;
//# sourceMappingURL=app.js.map