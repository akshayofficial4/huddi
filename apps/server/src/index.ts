import "dotenv/config"
import express from 'express';
import { connectDB } from "./config/db";
const app = express();
const PORT = process.env.PORT || 5000;

app.get("/api/health", (req , res) => {
    res.json({
        status: "ok",
        message: "Huddi server is alive",
    });
});

const startServer = async (): Promise<void> => {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`Huddi server is running on port ${PORT}`);
    });
};
startServer();