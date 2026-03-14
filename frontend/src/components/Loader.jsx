import React from 'react';

const Loader = ({ text = 'Loading...' }) => (
  <div className="loader-wrapper">
    <div className="spinner" />
    <span className="loader-text">{text}</span>
  </div>
);

export const InlineLoader = () => (
  <div className="spinner spinner-sm" style={{ display: 'inline-block' }} />
);

export default Loader;
