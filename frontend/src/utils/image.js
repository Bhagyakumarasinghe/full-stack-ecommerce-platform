export const PLACEHOLDER_IMAGE = '/placeholder-product.svg';

const escapeSvgText = (text) =>
  String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const createInlineFallback = (label = 'Product Image') => {
  const safeLabel = escapeSvgText(label).slice(0, 42);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800" role="img" aria-label="${safeLabel}">
      <defs>
        <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="#f8fafc" />
          <stop offset="100%" stop-color="#dbeafe" />
        </linearGradient>
      </defs>
      <rect width="800" height="800" fill="url(#bg)" />
      <rect x="76" y="76" width="648" height="648" rx="32" fill="#ffffff" stroke="#cbd5e1" stroke-width="4" />
      <circle cx="250" cy="260" r="78" fill="#bfdbfe" />
      <path d="M170 560l125-135 88 86 116-144 131 193H170z" fill="#64748b" opacity="0.9" />
      <text x="400" y="640" text-anchor="middle" font-family="Arial, sans-serif" font-size="34" font-weight="700" fill="#1e293b">${safeLabel}</text>
      <text x="400" y="685" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" fill="#64748b">Preview not available</text>
    </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

export const getImageUrl = (imagePath) => {
  if (!imagePath) return PLACEHOLDER_IMAGE;
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) return imagePath;
  if (imagePath.startsWith('/')) return imagePath;
  return `/${imagePath}`;
};

export const handleImageError = (e) => {
  if (e.currentTarget.dataset.fallbackApplied === 'true') return;
  e.currentTarget.dataset.fallbackApplied = 'true';
  e.currentTarget.src = createInlineFallback(e.currentTarget.alt || 'Product Image');
};
