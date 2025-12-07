import React from 'react';
import type { Product } from '../types';

interface Props {
  product: Product;
  onViewDetails: (id: string) => void;
}

const ProductCard: React.FC<Props> = ({ product, onViewDetails }) => {
  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p className="description">{product.description}</p>
      
      <div className="rating-info">
        <span className="stars">{product.averageRating}</span>
        <span className="rating-text">
          {product.averageRating.toFixed(1)} ({product.reviewCount} reviews)
        </span>
      </div>
      
      <button onClick={() => onViewDetails(product._id)} className="btn-primary">
        View Details & Reviews
      </button>
    </div>
  );
};

export default ProductCard;