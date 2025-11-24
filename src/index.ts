import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.ts";
import categoryRoutes from "./routes/categoryRoute.ts";
import productRoutes from "./routes/productRoute.ts";
import loggingMiddleware from "./middleware/loggingMiddleware.ts";
import errorHandlingMiddleware from "./middleware/errorHandlingMiddleware.ts";
// Connect to MongoDB before starting the server
connectDB();
const port = process.env.PORT || 5000;
const app = express();

dotenv.config();

app.use(loggingMiddleware);
app.use(cors());
app.use(express.json());
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use(errorHandlingMiddleware);
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
