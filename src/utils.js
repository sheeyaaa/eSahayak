export function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function inr(amount) {
  return `₹${Number(amount || 0).toLocaleString('en-IN')}`;
}

export function makeSampleLogoSvgDataUrl(brandText = 'ChaiCraft') {
  const initials = (brandText || 'TM').trim().slice(0, 2).toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4338ca"/><stop offset="100%" stop-color="#0ea5e9"/></linearGradient></defs>
    <rect width="240" height="240" rx="36" fill="url(#g)"/>
    <circle cx="120" cy="100" r="52" fill="rgba(255,255,255,0.16)"/>
    <text x="120" y="114" text-anchor="middle" font-family="Arial,sans-serif" font-size="44" font-weight="700" fill="#ffffff">${initials}</text>
    <text x="120" y="194" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" font-weight="600" fill="#e0f2fe">${esc(brandText.slice(0, 14))}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
