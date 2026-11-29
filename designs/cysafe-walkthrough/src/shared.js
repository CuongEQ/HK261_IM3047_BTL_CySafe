// CySafe Shared Helpers & Icon definitions
const P = {
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  'shield-check': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
  megaphone: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.1 9.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  flask: '<path d="M9 3h6"/><path d="M10 3v6.5L4.6 18.4A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.4-2.6L14 9.5V3"/><path d="M7 15h10"/>',
  book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  'check-circle': '<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  ban: '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
  newspaper: '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0V11h4"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8z"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/>',
  'user-elder': '<circle cx="11" cy="5" r="2.5"/><path d="M11 8.5c-2 0-3 1.5-3 3.5v3l-2 6"/><path d="M11 8.5c1.5 0 2.5 1 3 2.5l1 3h2"/><path d="M10 15l2 6"/><path d="M18 13v8"/>',
  graduation: '<path d="M22 10 12 5 2 10l10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M15.5 13.5 17 22l-5-3-5 3 1.5-8.5"/>',
  video: '<path d="m22 8-6 4 6 4V8z"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
  sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 17v4"/><path d="M17 19h4"/>',
  'text-size': '<path d="M3 19 8 5l5 14"/><path d="M4.8 14h6.4"/><path d="M15 19l3.5-9 3.5 9"/><path d="M16.2 16h4.6"/>',
};

window.CyIcon = function(name, size = 20, extraClass = '') {
  const path = P[name] || P.shield;
  return '<svg class="icon ' + extraClass + '" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>';
};

window.renderRealNavbar = function(active = 'home') {
  return '<nav class="cy-real-navbar" style="position:absolute;top:0;left:0;right:0;height:78px;background:rgba(250,249,245,0.96);backdrop-filter:blur(12px);border-bottom:1px solid #D2CBB8;display:flex;align-items:center;justify-content:space-between;padding:0 64px;z-index:100;font-family:var(--font-sans)">' +
    '<div style="display:flex;align-items:center;gap:12px">' +
      '<div style="width:40px;height:40px;border-radius:10px;background:#A6461F;display:flex;align-items:center;justify-content:center;color:#FAF9F5">' + window.CyIcon('shield', 24) + '</div>' +
      '<div>' +
        '<div style="font-family:var(--font-heading);font-size:22px;font-weight:800;color:#141413;line-height:1.1">CySafe Vietnam</div>' +
        '<div style="font-size:12px;color:#57564F;letter-spacing:0.04em">Lá Chắn Số Toàn Dân</div>' +
      '</div>' +
    '</div>' +
    '<div style="display:flex;align-items:center;gap:8px">' +
      '<div class="cy-nav-item ' + (active === 'home' ? 'active' : '') + '" style="padding:10px 18px;border-radius:8px;font-size:16px;font-weight:' + (active === 'home' ? '700' : '500') + ';color:' + (active === 'home' ? '#A6461F' : '#383734') + ';background:' + (active === 'home' ? 'rgba(166,70,31,0.08)' : 'transparent') + '">Trang Chủ</div>' +
      '<div class="cy-nav-item ' + (active === 'handbook' ? 'active' : '') + '" style="padding:10px 18px;border-radius:8px;font-size:16px;font-weight:' + (active === 'handbook' ? '700' : '500') + ';color:' + (active === 'handbook' ? '#A6461F' : '#383734') + ';background:' + (active === 'handbook' ? 'rgba(166,70,31,0.08)' : 'transparent') + '">' + window.CyIcon('book', 17) + ' Cẩm Nang</div>' +
      '<div class="cy-nav-item ' + (active === 'tools' ? 'active' : '') + '" style="padding:10px 18px;border-radius:8px;font-size:16px;font-weight:' + (active === 'tools' ? '700' : '500') + ';color:' + (active === 'tools' ? '#A6461F' : '#383734') + ';background:' + (active === 'tools' ? 'rgba(166,70,31,0.08)' : 'transparent') + '">' + window.CyIcon('link', 17) + ' Công Cụ</div>' +
      '<div class="cy-nav-item ' + (active === 'lab' ? 'active' : '') + '" style="padding:10px 18px;border-radius:8px;font-size:16px;font-weight:' + (active === 'lab' ? '700' : '500') + ';color:' + (active === 'lab' ? '#A6461F' : '#383734') + ';background:' + (active === 'lab' ? 'rgba(166,70,31,0.08)' : 'transparent') + '">' + window.CyIcon('flask', 17) + ' Phòng Lab</div>' +
      '<div class="cy-nav-item ' + (active === 'quiz' ? 'active' : '') + '" style="padding:10px 18px;border-radius:8px;font-size:16px;font-weight:' + (active === 'quiz' ? '700' : '500') + ';color:' + (active === 'quiz' ? '#A6461F' : '#383734') + ';background:' + (active === 'quiz' ? 'rgba(166,70,31,0.08)' : 'transparent') + '">' + window.CyIcon('award', 17) + ' Kiểm Tra CSI</div>' +
    '</div>' +
    '<div class="header-actions" style="display:flex;align-items:center;gap:12px">' +
      '<button type="button" class="elder-toggle elder-toggle--header" style="display:inline-flex;align-items:center;gap:8px;padding:9px 16px;min-height:42px;border-radius:999px;background:#F3F0E8;border:1.5px solid #D2CBB8;color:#141413;font-family:var(--font-sans);font-size:15px;font-weight:700;cursor:pointer">' +
        window.CyIcon('text-size', 20) +
        '<span class="elder-toggle-text">Chữ lớn</span>' +
      '</button>' +
    '</div>' +
  '</nav>';
};
