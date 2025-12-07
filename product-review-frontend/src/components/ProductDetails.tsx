import React, { useEffect, useState } from 'react';
import type { Product, Review } from '../types';
import { productApi } from '../services/api';
import ReviewForm from './ReviewForm';

interface Props {
  productId: string;
  onBack: () => void;
}

const ProductDetails = ({ productId, onBack }:Props) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProductDetails();
  }, [productId]);

  const fetchProductDetails = async () => {
    try {
      setLoading(true);
      const data = await productApi.getProductById(productId);
      setProduct(data.product);
      setReviews(data.reviews);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!product) return <div className="error">Product not found</div>;

  return (
    <div className="product-details">
      <button onClick={onBack} className="btn-back">← Back to Products</button>
      
      <div className="product-header">
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <div className="rating-summary">
          <span className="stars">{product.averageRating}</span>
          <span>{product.averageRating.toFixed(1)} ({product.reviewCount} reviews)</span>
        </div>
      </div>

      <ReviewForm productId={productId} onSuccess={fetchProductDetails} />

      <div className="reviews-section">
        <h2>Reviews ({reviews.length})</h2>
        
        {reviews.length === 0 ? (
          <p className="no-reviews">No reviews yet. Be the first to review!</p>
        ) : (
          <div className="reviews-list">
            {reviews.map((review) => (
              <div key={review._id} className="review-card">
                <div className="review-header">
                  <span className="review-email">{review.userEmail}</span>
                  <span className="review-rating">{review.rating}</span>
                </div>
                <p className="review-comment">{review.comment}</p>
                <span className="review-date">
                  {new Date(review.createdAt).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;