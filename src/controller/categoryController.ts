import express from "express";
import Category from "../models/categoryModel.ts";
import Product from "../models/productModel.ts";

export const createCategory = async (
  req: express.Request,
  res: express.Response
): Promise<void> => {
  try {
    const { name } = req.body as { name: string };
    if (!name) {
      res.status(400).json({ message: "Category name is required" });
      return;
    }
    const newCategory = new Category({ name });
    const savedCategory = await newCategory.save();
    res.status(201).json(savedCategory);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

export const getCategories = async (
  req: express.Request,
  res: express.Response
) => {
  try {
    const categories = await Category.find();
    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

export const getCategoryById = async (
  req: express.Request,
  res: express.Response
) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      res.status(404).json({ message: "Category not found" });
      return;
    }
    res.status(200).json(category);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// Get products by category ID
export const getProductsByCategory = async (
  req: express.Request,
  res: express.Response
) => {
  try {
    const products = await Product.find({ category_id: req.params.categoryId });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};
