/**
 * CySafe Vietnam - Toast Notification
 * -------------------------------------------------------------
 * Thay thế hoàn toàn alert() mặc định của trình duyệt.
 * - Không chặn luồng tương tác.
 * - Dùng biến màu hệ thống: --bg-card, --cyan, --shadow-glow-cyan,
 *   animation trượt theo --transition-spring.
 * - Thân thiện người cao tuổi: chữ lớn, hiển thị đủ lâu, tạm dừng khi
 *   rê chuột / focus, có nút đóng rõ ràng và được đọc bởi trình đọc màn hình.
 *
 * Sử dụng: showToast(message, type = 'success' | 'warn' | 'danger' | 'info', options)
 */

import { icon } from './icons.js';

const TYPE_META = {
  success: { icon: 'check-circle', title: 'Thành công' },
  warn: { icon: 'alert-triangle', title: 'Lưu ý' },
  danger: { icon: 'alert-octagon', title: 'Cảnh báo' },
  info: { icon: 'info', title: 'Thông tin' },
};

function getRegion() {
  let region = document.getElementById('toast-region');
  if (!region) {
    region = document.createElement('div');
    region.id = 'toast-region';
    region.className = 'toast-region';
    region.setAttribute('role', 'region');
    region.setAttribute('aria-label', 'Thông báo');
    document.body.appendChild(region);
  }
  return region;
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Hiển thị thông báo nổi.
 * @param {string} message  Nội dung (hỗ trợ xuống dòng \n)
 * @param {'success'|'warn'|'danger'|'info'} type
 * @param {{title?: string, duration?: number}} options
 */
export function showToast(message, type = 'success', options = {}) {
  const meta = TYPE_META[type] || TYPE_META.success;
  const region = getRegion();
  const lengthBonus = Math.min(8000, String(message).length * 45);
  const duration = options.duration ?? 5000 + lengthBonus;

  const toast = document.createElement('div');
  toast.className = `cy-toast cy-toast--${type}`;
  // danger => assertive để trình đọc màn hình đọc ngay
  toast.setAttribute('role', type === 'danger' ? 'alert' : 'status');
  toast.setAttribute('aria-live', type === 'danger' ? 'assertive' : 'polite');

  const body = escapeHTML(message).replace(/\n/g, '<br>');
  toast.innerHTML = `
    <span class="cy-toast__icon" aria-hidden="true">${icon(meta.icon, 24)}</span>
    <div class="cy-toast__body">
      <strong class="cy-toast__title">${escapeHTML(options.title || meta.title)}</strong>
      <p class="cy-toast__msg">${body}</p>
    </div>
    <button type="button" class="cy-toast__close" aria-label="Đóng thông báo">${icon('x', 20)}</button>
    <span class="cy-toast__timer" aria-hidden="true" style="animation-duration:${duration}ms"></span>
  `;

  region.appendChild(toast);
  // Giới hạn tối đa 3 toast cùng lúc
  while (region.children.length > 3) region.firstElementChild.remove();

  requestAnimationFrame(() => toast.classList.add('is-visible'));

  let remaining = duration;
  let startedAt = Date.now();
  let timer = setTimeout(dismiss, remaining);

  function dismiss() {
    clearTimeout(timer);
    toast.classList.remove('is-visible');
    toast.classList.add('is-leaving');
    setTimeout(() => toast.remove(), 450);
  }

  const pause = () => {
    clearTimeout(timer);
    remaining -= Date.now() - startedAt;
    toast.classList.add('is-paused');
  };
  const resume = () => {
    startedAt = Date.now();
    clearTimeout(timer);
    timer = setTimeout(dismiss, Math.max(1500, remaining));
    toast.classList.remove('is-paused');
  };

  toast.addEventListener('mouseenter', pause);
  toast.addEventListener('mouseleave', resume);
  toast.addEventListener('focusin', pause);
  toast.addEventListener('focusout', resume);
  toast.querySelector('.cy-toast__close').addEventListener('click', dismiss);

  return { dismiss };
}

