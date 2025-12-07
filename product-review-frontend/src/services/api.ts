import axios from 'axios';
import type { Product, Review, ReviewFormData } from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const productApi = {
  // Get all products
  getAllProducts: async (): Promise<Product[]> => {
    const response = await api.get('/products');
    return response.data.data;
  },

  // Get product by ID 
  getProductById: async (id: string): Promise<{ product: Product; reviews: Review[] }> => {
    const response = await api.get(`/products/${id}`);
    return response.data.data;
  },

  createProduct: async (data: { name: string; description: string }): Promise<Product> => {
    const response = await api.post('/products', data);
    return response.data.data;
  },
};

export const reviewApi = {
  // Submit review
  submitReview: async (data: ReviewFormData) => {
    const response = await api.post('/reviews', data);
    return response.data;
  },
};