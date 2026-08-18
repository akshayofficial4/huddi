import "dotenv/config"
import express from 'express';
const app = express();
const PORT = process.env.PORT || 5000;

app.get("/api/health", (req , res) => {
    res.json({
        status: "ok",
        message: "Huddi server is alive",
    });
});

app.listen(PORT, () => {
    console.log(`Huddi server is running on port ${PORT}`)
});