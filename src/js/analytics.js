/**
 * CySafe Vietnam - Community Event Tracking
 * -------------------------------------------------------------
 * Chuẩn hóa toàn bộ sự kiện tương tác cộng đồng qua MỘT hàm duy nhất:
 *   trackCommunityEvent(eventName, payload)
 *
 * Hàm này:
 *  1. Gửi sự kiện tới Vercel Web Analytics (nếu đã inject).
 *  2. Gửi sự kiện tới Google Analytics 4 (nếu trang có gtag).
 *  3. Đẩy vào window.dataLayer (Google Tag Manager).
 *  4. Lưu bộ đếm tương tác cục bộ (localStorage) để hiển thị
 *     "Đóng góp của bạn" và phục vụ trích xuất số liệu báo cáo.
 *  5. Phát CustomEvent 'cysafe:track' để các widget trên trang cập nhật.
 */

import { track } from '@vercel/analytics';

// Danh sách sự kiện chuẩn hóa (dùng hằng số để tránh gõ sai tên)
export const COMMUNITY_EVENTS = {
  PLEDGE_SIGNED: 'pledge_signed',
  QUIZ_COMPLETED: 'quiz_completed',
  LAB_SCENARIO_COMPLETED: 'lab_scenario_completed',
  URL_SCANNED: 'url_scanned',
  CONTENT_SHARED: 'content_shared',
  CERTIFICATE_DOWNLOADED: 'certificate_downloaded',
  SOCIAL_LINK_CLICKED: 'social_link_clicked',
  FEEDBACK_OPENED: 'feedback_form_opened',
  SURVEY_SUBMITTED: 'survey_submitted',
  ELDER_MODE_TOGGLED: 'elder_mode_toggled',
};

const STORAGE_KEY = 'cysafe:community-counters';

const isDev = (() => {
  try {
    return Boolean(import.meta.env?.DEV);
  } catch {
    return false;
  }
})();

/** Vercel Analytics chỉ nhận giá trị kiểu string | number | boolean | null */
function sanitizePayload(payload = {}) {
  const clean = {};
  Object.entries(payload).forEach(([key, value]) => {
    if (value === undefined) return;
    if (value === null || ['string', 'number', 'boolean'].includes(typeof value)) {
      clean[key] = typeof value === 'string' ? value.slice(0, 255) : value;
    } else {
      clean[key] = String(value).slice(0, 255);
    }
  });
  return clean;
}

export function getCommunityCounters() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function bumpCounter(eventName) {
  try {
    const counters = getCommunityCounters();
    counters[eventName] = (counters[eventName] || 0) + 1;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(counters));
    return counters;
  } catch {
    return {};
  }
}

/**
 * Hàm tracking chung cho mọi sự kiện cộng đồng quan trọng.
 * @param {string} eventName - tên sự kiện (xem COMMUNITY_EVENTS)
 * @param {object} payload   - dữ liệu kèm theo (phẳng, kiểu nguyên thủy)
 */
export function trackCommunityEvent(eventName, payload = {}) {
  if (!eventName) return;
  const data = sanitizePayload({ ...payload, page: (location.hash || '#/home').split('?')[0] });

  // 1. Vercel Web Analytics
  try {
    track(eventName, data);
  } catch (err) {
    if (isDev) console.warn('[CySafe] Vercel track lỗi:', err);
  }

  // 2. Google Analytics 4 (nếu có)
  try {
    if (typeof window.gtag === 'function') window.gtag('event', eventName, data);
  } catch { /* bỏ qua */ }

  // 3. Google Tag Manager dataLayer (nếu có)
  try {
    if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event: eventName, ...data });
  } catch { /* bỏ qua */ }

  // 4. Bộ đếm cục bộ
  const counters = bumpCounter(eventName);

  // 5. Thông báo cho các widget đang lắng nghe
  window.dispatchEvent(new CustomEvent('cysafe:track', { detail: { eventName, payload: data, counters } }));

  if (isDev) console.info('[CySafe track]', eventName, data);
}

