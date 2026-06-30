import dotenv from "dotenv";
dotenv.config();

import express from "express";
import productsRouter from "./src/routes/products.router.js"
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Bienvenidos a la API REST" });
});

app.use("/api/products", productsRouter);
export default app;