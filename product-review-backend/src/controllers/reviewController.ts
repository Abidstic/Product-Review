import { Request, Response } from 'express';
import Review from '../models/Review';
import Product, { IProduct } from '../models/Product';
import mongoose from 'mongoose';

export const submitReview = async (req: Request, res: Response) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { productId, userEmail, rating, comment } = req.body;
    const product = await Product.findById(productId).session(session) as IProduct | null;
    
    if (!product) {
      await session.abortTransaction();
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const review = await Review.create([{ productId, userEmail, rating, comment }], { session });

    const reviews = await Review.find({ productId }).session(session);
    const totalRating = reviews.reduce((sum, r) => sum + r.rating, 0);
    const averageRating = totalRating / reviews.length;

    product.averageRating = averageRating;
    product.reviewCount = reviews.length;
    await product.save({ session });

    await session.commitTransaction();
    
    res.status(201).json({ 
      success: true, 
      data: review[0],
      product: { averageRating: product.averageRating, reviewCount: product.reviewCount }
    });
  } catch (error: any) {
    await session.abortTransaction();
    
    if (error.code === 11000) {
      return res.status(400).json({ 
        success: false, 
        message: 'You have already reviewed this product' 
      });
    }
    
    res.status(400).json({ success: false, message: 'Error submitting review', error });
  } finally {
    session.endSession();
  }
};

export const getReviewsByProduct = async (req: Request, res: Response) => {
  try {
    const { productId } = req.params;
    
    const reviews = await Review.find({ productId })
      .sort({ createdAt: -1 })
      .select('userEmail rating comment createdAt');
    
    res.json({ success: true, data: reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};