import Product from "../models/productModel.ts";
import express from "express";

export const createProduct = async (
  req: express.Request,
  res: express.Response
): Promise<void> => {
  try {
    const { name, price, category_id } = req.body as {
      name: string;
      price: number;
      category_id: string;
    };
    if (!name || !price || !category_id) {
      res.status(400).json({ message: "All fields are required" });
      return;
    }
    const newProduct = new Product({
      name,
      price,
      category_id,
    });
    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

export const getProducts = async (
  req: express.Request,
  res: express.Response
) => {
  try {
    const products = await Product.find().populate("category_id");
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

export const getProductById = async (
  req: express.Request,
  res: express.Response
) => {
  try {
    const product = await Product.findById(req.params.id).populate(
      "category_id"
    );
    if (!product) {
      res.status(404).json({ message: "Product not found" });
      return;
    }
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

export const updateProduct = async (
  req: express.Request,
  res: express.Response
) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedProduct) {
      res.status(404).json({ message: "Product not found" });
      return;
    }
    res.status(200).json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};
