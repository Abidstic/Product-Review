export interface Product {
  _id: string;
  name: string;
  description: string;
  averageRating: number;
  reviewCount: number;
  createdAt: string;
}

export interface Review {
  _id: string;
  productId: string;
  userEmail: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface ReviewFormData {
  productId: string;
  userEmail: string;
  rating: number;
  comment: string;
}