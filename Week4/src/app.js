import express from "express";

export const app = express();
app.use(express.json()); // reads JSON request bodies into req.body

app.get("/health", (req, res) => {
    res.json({ ok: true });
});