import React from 'react';
import { Star, StarHalf } from 'lucide-react';

const StarRating = ({ rating }) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;

  for (let i = 1; i <= 5; i++) {
    if (i <= fullStars) {
      stars.push(<Star key={i} className="star filled" size={16} fill="currentColor" />);
    } else if (i === fullStars + 1 && hasHalfStar) {
      stars.push(<StarHalf key={i} className="star half" size={16} fill="currentColor" />);
    } else {
      stars.push(<Star key={i} className="star empty" size={16} />);
    }
  }

  return <div className="stars-container">{stars}</div>;
};

export default StarRating;
