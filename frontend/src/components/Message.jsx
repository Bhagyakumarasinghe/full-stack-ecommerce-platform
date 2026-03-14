import React from 'react';

const Message = ({ type = 'info', children }) => {
  const icons = { success: '✅', danger: '❌', warning: '⚠️', info: 'ℹ️' };
  return (
    <div className={`alert alert-${type}`}>
      <span className="alert-icon">{icons[type]}</span>
      <span>{children}</span>
    </div>
  );
};

export default Message;
