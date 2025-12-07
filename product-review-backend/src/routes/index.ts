import express from 'express';
import { getAllProducts, getProductById, createProduct } from '../controllers/productController';
import { submitReview, getReviewsByProduct } from '../controllers/reviewController';

const router = express.Router();

// Product routes
router.get('/products', getAllProducts);
router.get('/products/:id', getProductById);
router.post('/products', createProduct);

// Review routes
router.post('/reviews', submitReview);
router.get('/reviews/product/:productId', getReviewsByProduct);

export default router;