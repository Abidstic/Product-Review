import { Request, Response } from 'express';
import Product from '../models/Product';
import Review from '../models/Review';

export const getAllProducts = async (req: Request, res: Response) => {
  try {
    const products = await Product.find()
      .sort({ createdAt: -1 })
      .select('name description averageRating reviewCount createdAt');
    
    res.json({ success: true, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const getProductById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const reviews = await Review.find({ productId: id })
      .sort({ createdAt: -1 })
      .select('userEmail rating comment createdAt');

    res.json({ success: true, data: { product, reviews } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const createProduct = async (req: Request, res: Response) => {
  try {
    const { name, description } = req.body;
    
    const product = await Product.create({ name, description });
    
    res.status(201).json({ success: true, data: product });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Validation error', error });
  }
};