import React from 'react';

const Pagination = ({ page, pages, onPageChange }) => {
  if (pages <= 1) return null;

  const getPageNumbers = () => {
    const delta = 2;
    const start = Math.max(2, page - delta);
    const end = Math.min(pages - 1, page + delta);
    const pages_arr = [1];
    if (start > 2) pages_arr.push('...');
    for (let i = start; i <= end; i++) pages_arr.push(i);
    if (end < pages - 1) pages_arr.push('...');
    if (pages > 1) pages_arr.push(pages);
    return pages_arr;
  };

  return (
    <div className="pagination">
      <button
        className="page-btn"
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
      >
        ←
      </button>
      {getPageNumbers().map((p, idx) =>
        p === '...' ? (
          <span key={`ellipsis-${idx}`} style={{ padding: '0 4px', color: 'var(--text-muted)' }}>…</span>
        ) : (
          <button
            key={p}
            className={`page-btn ${p === page ? 'active' : ''}`}
            onClick={() => onPageChange(p)}
          >
            {p}
          </button>
        )
      )}
      <button
        className="page-btn"
        onClick={() => onPageChange(page + 1)}
        disabled={page === pages}
      >
        →
      </button>
    </div>
  );
};

export default Pagination;
