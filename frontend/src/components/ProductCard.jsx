import React from 'react';
import { Link } from 'react-router-dom';
import StarRating from './StarRating';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <Link to={`/products/${product._id}`} className="product-image-link">
        <img src={product.imageUrl || 'https://via.placeholder.com/300'} alt={product.name} className="product-image" />
      </Link>
      <div className="product-info">
        <Link to={`/products/${product._id}`} className="product-title-link">
          <h3 className="product-title">{product.name}</h3>
        </Link>
        <div className="product-rating">
          <StarRating rating={product.rating} />
        </div>
        <div className="product-price">${product.price.toFixed(2)}</div>
        <Link to={`/products/${product._id}`} className="btn-view">View Details</Link>
      </div>
    </div>
  );
};

export default ProductCard;
