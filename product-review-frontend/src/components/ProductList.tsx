import React, { useEffect, useState } from 'react';
import type { Product } from '../types';
import { productApi } from '../services/api';
import ProductCard from './ProductCard';

interface Props {
  onSelectProduct: (id: string) => void;
}

const ProductList: React.FC<Props> = ({ onSelectProduct }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await productApi.getAllProducts();
      setProducts(data);
    } catch (err) {
      setError('Failed to load products');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading products...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="product-list">
      <h1>Products</h1>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
            onViewDetails={onSelectProduct}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductList;