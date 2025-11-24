import express from "express";
import {
  createCategory,
  getCategories,
  getCategoryById,
  getProductsByCategory,
} from "../controller/categoryController.ts";

const router = express.Router();

// Example route for categories
router.post("/", createCategory);
router.get("/", getCategories);
router.get("/:id", getCategoryById);
router.get("/:categoryId/products", getProductsByCategory);

export default router;
