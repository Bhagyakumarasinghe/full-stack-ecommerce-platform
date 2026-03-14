import React from 'react';

const Rating = ({ value, numReviews, size = 'sm' }) => {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="rating">
      {stars.map((star) => (
        <span
          key={star}
          className={`star ${
            value >= star ? 'filled' : value >= star - 0.5 ? 'half' : ''
          }`}
          style={{ fontSize: size === 'lg' ? '1.2rem' : '0.95rem' }}
        >
          {value >= star ? '★' : value >= star - 0.5 ? '⯨' : '☆'}
        </span>
      ))}
      {numReviews !== undefined && (
        <span className="rating-count">({numReviews})</span>
      )}
    </div>
  );
};

export default Rating;
