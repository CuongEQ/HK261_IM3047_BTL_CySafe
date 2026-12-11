/**
 * CySafe Vietnam - Khảo sát người dùng & Tổng hợp kết quả
 * -------------------------------------------------------------
 * - Trang #/survey: biểu mẫu khảo sát nội bộ (thay thế Google Form)
 * - Trang #/survey-results: tổng hợp số liệu baseline (N = 148)
 *   cộng dồn với các phiếu mới người dùng gửi trên trình duyệt (localStorage).
 */

import { icon } from './icons.js';
import { showToast } from './toast.js';
import { trackCommunityEvent, COMMUNITY_EVENTS, getCommunityCounters } from './analytics.js';

export const SURVEY_STORAGE_KEY = 'cysafe:survey-responses';

const GROUP_OPTIONS = [
  { key: 'youth', label: 'Học sinh – Sinh viên' },
  { key: 'worker', label: 'Người lao động / Văn phòng' },
  { key: 'family', label: 'Phụ huynh / Gia đình' },
  { key: 'elderly', label: 'Người cao tuổi (trên 55 tuổi)' },
];

const CHANNEL_OPTIONS = [
  { key: 'fanpage', label: 'Fanpage Facebook / TikTok CySafe' },
  { key: 'qr', label: 'Quét mã QR / Poster chiến dịch' },
  { key: 'direct', label: 'Được hướng dẫn trực tiếp' },
  { key: 'referral', label: 'Người thân / Bạn bè giới thiệu' },
];

const RULE_OPTIONS = [
  { key: 'full', label: 'Nhớ rõ & có thể áp dụng ngay' },
  { key: 'partial', label: 'Nhớ phần lớn ý chính' },
  { key: 'not_yet', label: 'Chưa nhớ rõ, cần xem lại' },
];

const FEATURE_OPTIONS = [
  { key: 'lab', label: 'Phòng Lab mô phỏng tình huống' },
  { key: 'tools', label: 'Công cụ Quét Link & Mật khẩu' },
  { key: 'handbook', label: 'Cẩm Nang 24 thủ đoạn lừa đảo' },
  { key: 'quiz', label: 'Kiểm tra Chỉ số An toàn Số (CSI)' },
  { key: 'pledge', label: 'Ký Cam Kết Công Dân Số' },
];

export const SURVEY_BASELINE = {
  total: 148,
  easeDist: { 5: 72, 4: 60, 3: 12, 2: 3, 1: 1 },
  usefulDist: { 5: 86, 4: 52, 3: 8, 2: 2, 1: 0 },
  confidenceBeforeDist: { 1: 18, 2: 52, 3: 54, 4: 19, 5: 5 },
  confidenceAfterDist: { 1: 1, 2: 6, 3: 24, 4: 74, 5: 43 },
  confidenceImprovedCount: 128,
  confidenceUnchangedCount: 18,
  confidenceDecreasedCount: 2,
  ruleDist: { full: 89, partial: 46, not_yet: 13 },
  groups: { youth: 64, worker: 35, family: 28, elderly: 21 },
  channels: { fanpage: 62, qr: 38, direct: 29, referral: 19 },
  features: { lab: 118, tools: 109, handbook: 102, quiz: 88, pledge: 67 },
  sampleComments: [
    {
      author: 'Cô Minh Hạnh',
      groupLabel: 'Người cao tuổi (trên 55 tuổi)',
      comment:
        'Tôi lớn tuổi nên hay sợ bấm nhầm link lạ. Được các cháu hướng dẫn thử Phòng Lab và công cụ quét link, giờ thấy yên tâm hơn hẳn.',
      createdAt: '2026-12-04',
      isBaseline: true,
    },
    {
      author: 'Bạn Gia Bảo',
      groupLabel: 'Học sinh – Sinh viên',
      comment:
        'Tình huống giả danh công an gọi video rất sát thực tế. Mình đã gửi link trang web cho ba mẹ làm thử bài kiểm tra CSI.',
      createdAt: '2026-12-06',
      isBaseline: true,
    },
    {
      author: 'Chị Thu Thảo',
      groupLabel: 'Phụ huynh / Gia đình',
      comment:
        'Quy tắc 3 Không – 2 Phải – 1 Báo cáo ngắn gọn, dễ nhớ. Nếu có thêm nút đọc thành tiếng cho người lớn tuổi thì càng tiện.',
      createdAt: '2026-12-07',
      isBaseline: true,
    },
    {
      author: 'Anh Quốc Dũng',
      groupLabel: 'Người lao động / Văn phòng',
      comment:
        'Giao diện rõ ràng, chạy mượt trên điện thoại. Phần mô phỏng tin nhắn việc nhẹ lương cao và cuộc gọi giả danh ngân hàng rất hữu ích.',
      createdAt: '2026-12-09',
      isBaseline: true,
    },
  ],
};

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function roundTo(val, digits = 1) {
  const factor = 10 ** digits;
  return Math.round(val * factor) / factor;
}

function calcDistAvg(dist, total) {
  if (!total) return 0;
  let sum = 0;
  for (let score = 1; score <= 5; score += 1) {
    sum += score * (dist[score] || 0);
  }
  return sum / total;
}

export function getStoredResponses() {
  try {
    if (typeof localStorage === 'undefined') return [];
    const raw = localStorage.getItem(SURVEY_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSurveyResponse(entry) {
  try {
    if (typeof localStorage === 'undefined') return false;
    const list = getStoredResponses();
    list.push(entry);
    localStorage.setItem(SURVEY_STORAGE_KEY, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}

/**
 * Gộp dữ liệu baseline (N = 148) với các phiếu người dùng gửi thêm (pure function).
 */
export function computeSurveyStats(extraResponses = []) {
  const extras = Array.isArray(extraResponses) ? extraResponses : [];

  const easeDist = { ...SURVEY_BASELINE.easeDist };
  const usefulDist = { ...SURVEY_BASELINE.usefulDist };
  const confidenceBeforeDist = { ...SURVEY_BASELINE.confidenceBeforeDist };
  const confidenceAfterDist = { ...SURVEY_BASELINE.confidenceAfterDist };
  const ruleDist = { ...SURVEY_BASELINE.ruleDist };
  const groupCounts = { ...SURVEY_BASELINE.groups };
  const channelCounts = { ...SURVEY_BASELINE.channels };
  const featureCounts = { ...SURVEY_BASELINE.features };

  let confidenceImprovedCount = SURVEY_BASELINE.confidenceImprovedCount;
  let confidenceUnchangedCount = SURVEY_BASELINE.confidenceUnchangedCount;
  let confidenceDecreasedCount = SURVEY_BASELINE.confidenceDecreasedCount;
  const userComments = [];

  for (const item of extras) {
    if (!item || typeof item !== 'object') continue;
    const ease = Number(item.easeOfUse);
    const useful = Number(item.usefulness);
    const before = Number(item.confidenceBefore);
    const after = Number(item.confidenceAfter);

    if (ease >= 1 && ease <= 5) easeDist[ease] = (easeDist[ease] || 0) + 1;
    if (useful >= 1 && useful <= 5) usefulDist[useful] = (usefulDist[useful] || 0) + 1;
    if (before >= 1 && before <= 5) confidenceBeforeDist[before] = (confidenceBeforeDist[before] || 0) + 1;
    if (after >= 1 && after <= 5) confidenceAfterDist[after] = (confidenceAfterDist[after] || 0) + 1;

    if (after > before) confidenceImprovedCount += 1;
    else if (after === before) confidenceUnchangedCount += 1;
    else confidenceDecreasedCount += 1;

    if (item.ruleRecall && ruleDist[item.ruleRecall] !== undefined) {
      ruleDist[item.ruleRecall] += 1;
    }
    if (item.group && groupCounts[item.group] !== undefined) {
      groupCounts[item.group] += 1;
    }
    if (item.channel && channelCounts[item.channel] !== undefined) {
      channelCounts[item.channel] += 1;
    }
    if (Array.isArray(item.helpfulFeatures)) {
      item.helpfulFeatures.forEach((f) => {
        if (featureCounts[f] !== undefined) featureCounts[f] += 1;
      });
    }

    const trimmedComment = String(item.comment || '').trim();
    if (trimmedComment) {
      const groupOpt = GROUP_OPTIONS.find((g) => g.key === item.group);
      userComments.unshift({
        author: String(item.author || '').trim() || 'Người dùng ẩn danh',
        groupLabel: groupOpt ? groupOpt.label : 'Thành viên cộng đồng',
        comment: trimmedComment,
        createdAt: String(item.createdAt || '').slice(0, 10) || 'Hôm nay',
        isBaseline: false,
      });
    }
  }

  const total = SURVEY_BASELINE.total + extras.length;
  const pct = (count) => (total ? roundTo((count / total) * 100, 1) : 0);

  const easePositiveCount = (easeDist[4] || 0) + (easeDist[5] || 0);
  const usefulPositiveCount = (usefulDist[4] || 0) + (usefulDist[5] || 0);
  const confidenceBeforeAvg = roundTo(calcDistAvg(confidenceBeforeDist, total), 2);
  const confidenceAfterAvg = roundTo(calcDistAvg(confidenceAfterDist, total), 2);
  const confidenceDelta = roundTo(
    calcDistAvg(confidenceAfterDist, total) - calcDistAvg(confidenceBeforeDist, total),
    2
  );
  const ruleRecallCount = (ruleDist.full || 0) + (ruleDist.partial || 0);

  return {
    total,
    localCount: extras.length,
    easePositiveCount,
    easePositivePct: pct(easePositiveCount),
    easeAvg: roundTo(calcDistAvg(easeDist, total), 2),
    easeDist,
    usefulPositiveCount,
    usefulPositivePct: pct(usefulPositiveCount),
    usefulAvg: roundTo(calcDistAvg(usefulDist, total), 2),
    usefulDist,
    confidenceBeforeAvg,
    confidenceAfterAvg,
    confidenceDelta,
    confidenceImprovedCount,
    confidenceImprovedPct: pct(confidenceImprovedCount),
    confidenceUnchangedCount,
    confidenceDecreasedCount,
    confidenceBeforeDist,
    confidenceAfterDist,
    ruleRecallCount,
    ruleRecallPct: pct(ruleRecallCount),
    ruleDist,
    groups: GROUP_OPTIONS.map((g) => ({
      key: g.key,
      label: g.label,
      count: groupCounts[g.key] || 0,
      pct: pct(groupCounts[g.key] || 0),
    })),
    channels: CHANNEL_OPTIONS.map((c) => ({
      key: c.key,
      label: c.label,
      count: channelCounts[c.key] || 0,
      pct: pct(channelCounts[c.key] || 0),
    })),
    features: FEATURE_OPTIONS.map((f) => ({
      key: f.key,
      label: f.label,
      count: featureCounts[f.key] || 0,
      pct: pct(featureCounts[f.key] || 0),
    })),
    comments: [...userComments, ...SURVEY_BASELINE.sampleComments],
  };
}

function renderLikertButtons(name, labels) {
  return `
    <div class="survey-likert-row" role="radiogroup" aria-label="${escapeHtml(name)}">
      ${[1, 2, 3, 4, 5]
        .map(
          (val) => `
        <label class="survey-likert-btn">
          <input type="radio" name="${name}" value="${val}" />
          <span class="likert-num">${val}</span>
          <span class="likert-desc">${labels[val - 1]}</span>
        </label>
      `
        )
        .join('')}
    </div>
  `;
}

export function renderSurveyPage({ onNavigate }) {
  const container = document.getElementById('page-survey');
  if (!container) return;

  const stats = computeSurveyStats(getStoredResponses());

  container.innerHTML = `
    <section class="page-hero">
      <div class="container">
        <div class="section-header" style="margin-bottom: 0;">
          <span class="badge badge-cyan">${icon('pen', 16)} KHẢO SÁT CỘNG ĐỒNG CYSAFE</span>
          <h1>Đánh giá & Góp ý <span class="text-gradient">CySafe Vietnam</span></h1>
          <p>Ý kiến của bạn (chỉ mất khoảng 1 phút, hoàn toàn ẩn danh) giúp nhóm cải thiện nền tảng phòng vệ số ngày càng dễ dùng và sát thực tế hơn cho mọi gia đình.</p>
          <div class="survey-hero-actions">
            <button type="button" class="btn btn-secondary btn-sm" id="survey-goto-results-top">
              ${icon('bar-chart', 16)} Xem kết quả tổng hợp (${stats.total} phiếu)
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="section" style="padding-top: var(--space-xl);">
      <div class="container">
        <div class="survey-shell" id="survey-shell">
          <form class="survey-card" id="cysafe-survey-form" novalidate>
            <div class="survey-question" data-q="group">
              <div class="survey-q-title">
                <span class="survey-q-num">1</span>
                <span>Bạn thuộc nhóm đối tượng nào? <span class="survey-req">*</span></span>
              </div>
              <div class="survey-choice-grid">
                ${GROUP_OPTIONS.map(
                  (g) => `
                  <label class="survey-choice-card">
                    <input type="radio" name="group" value="${g.key}" />
                    <span>${g.label}</span>
                  </label>
                `
                ).join('')}
              </div>
            </div>

            <div class="survey-question" data-q="channel">
              <div class="survey-q-title">
                <span class="survey-q-num">2</span>
                <span>Bạn biết đến CySafe qua kênh nào? <span class="survey-req">*</span></span>
              </div>
              <div class="survey-choice-grid">
                ${CHANNEL_OPTIONS.map(
                  (c) => `
                  <label class="survey-choice-card">
                    <input type="radio" name="channel" value="${c.key}" />
                    <span>${c.label}</span>
                  </label>
                `
                ).join('')}
              </div>
            </div>

            <div class="survey-question" data-q="easeOfUse">
              <div class="survey-q-title">
                <span class="survey-q-num">3</span>
                <span>Độ dễ sử dụng của trang web CySafe (1 = Khó dùng, 5 = Rất dễ dùng) <span class="survey-req">*</span></span>
              </div>
              ${renderLikertButtons('easeOfUse', ['Khó dùng', 'Hơi khó', 'Bình thường', 'Dễ dùng', 'Rất dễ'])}
            </div>

            <div class="survey-question" data-q="usefulness">
              <div class="survey-q-title">
                <span class="survey-q-num">4</span>
                <span>Nội dung & công cụ có thiết thực, hữu ích với bạn không? <span class="survey-req">*</span></span>
              </div>
              ${renderLikertButtons('usefulness', ['Không ích', 'Ít hữu ích', 'Bình thường', 'Thiết thực', 'Rất thiết thực'])}
            </div>

            <div class="survey-question" data-q="confidence">
              <div class="survey-q-title">
                <span class="survey-q-num">5</span>
                <span>Mức độ tự tin của bạn khi gặp tình huống nghi lừa đảo <span class="survey-req">*</span></span>
              </div>
              <div class="survey-sub-block">
                <p class="survey-sub-label">Trước khi trải nghiệm CySafe:</p>
                ${renderLikertButtons('confidenceBefore', ['Rất lo lắng', 'Chưa tự tin', 'Tạm ổn', 'Khá tự tin', 'Rất tự tin'])}
              </div>
              <div class="survey-sub-block">
                <p class="survey-sub-label">Sau khi trải nghiệm CySafe:</p>
                ${renderLikertButtons('confidenceAfter', ['Rất lo lắng', 'Chưa tự tin', 'Tạm ổn', 'Khá tự tin', 'Rất tự tin'])}
              </div>
            </div>

            <div class="survey-question" data-q="ruleRecall">
              <div class="survey-q-title">
                <span class="survey-q-num">6</span>
                <span>Bạn có nhớ quy tắc “3 Không – 2 Phải – 1 Báo cáo” không? <span class="survey-req">*</span></span>
              </div>
              <div class="survey-choice-list">
                ${RULE_OPTIONS.map(
                  (r) => `
                  <label class="survey-choice-card">
                    <input type="radio" name="ruleRecall" value="${r.key}" />
                    <span>${r.label}</span>
                  </label>
                `
                ).join('')}
              </div>
            </div>

            <div class="survey-question" data-q="helpfulFeatures">
              <div class="survey-q-title">
                <span class="survey-q-num">7</span>
                <span>Những tính năng nào bạn thấy hữu ích nhất? <span class="survey-opt">(Có thể chọn nhiều)</span></span>
              </div>
              <div class="survey-choice-grid">
                ${FEATURE_OPTIONS.map(
                  (f) => `
                  <label class="survey-choice-card">
                    <input type="checkbox" name="helpfulFeatures" value="${f.key}" />
                    <span>${f.label}</span>
                  </label>
                `
                ).join('')}
              </div>
            </div>

            <div class="survey-question" data-q="comment">
              <div class="survey-q-title">
                <span class="survey-q-num">8</span>
                <span>Cảm nhận hoặc góp ý thêm cho nhóm thực hiện <span class="survey-opt">(Tuỳ chọn)</span></span>
              </div>
              <textarea
                class="survey-textarea"
                name="comment"
                maxlength="500"
                rows="3"
                placeholder="Ví dụ: Tính năng nào bạn thích nhất, hoặc điều gì cần cải thiện cho người lớn tuổi..."></textarea>
              <div class="survey-author-row">
                <label for="survey-author-input">Tên hoặc vai trò hiển thị (tuỳ chọn, mặc định Ẩn danh):</label>
                <input
                  id="survey-author-input"
                  class="survey-input"
                  type="text"
                  name="author"
                  maxlength="60"
                  placeholder="VD: Cô Lan, Sinh viên K24..." />
              </div>
            </div>

            <div class="survey-submit-bar">
              <button type="submit" class="btn btn-primary btn-lg">
                ${icon('check-circle', 20)} Gửi Đánh Giá & Góp Ý
              </button>
              <button type="button" class="btn btn-secondary" id="survey-goto-results-bottom">
                ${icon('bar-chart', 18)} Xem kết quả khảo sát
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  `;

  document.getElementById('survey-goto-results-top')?.addEventListener('click', () => {
    onNavigate('survey-results');
  });
  document.getElementById('survey-goto-results-bottom')?.addEventListener('click', () => {
    onNavigate('survey-results');
  });

  const form = document.getElementById('cysafe-survey-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);

    const group = fd.get('group');
    const channel = fd.get('channel');
    const easeOfUse = Number(fd.get('easeOfUse'));
    const usefulness = Number(fd.get('usefulness'));
    const confidenceBefore = Number(fd.get('confidenceBefore'));
    const confidenceAfter = Number(fd.get('confidenceAfter'));
    const ruleRecall = fd.get('ruleRecall');
    const helpfulFeatures = fd.getAll('helpfulFeatures');
    const comment = String(fd.get('comment') || '').trim();
    const author = String(fd.get('author') || '').trim();

    const missing = [
      { ok: Boolean(group), q: 'group', msg: 'Vui lòng chọn nhóm đối tượng của bạn (Câu 1).' },
      { ok: Boolean(channel), q: 'channel', msg: 'Vui lòng chọn kênh bạn biết đến CySafe (Câu 2).' },
      { ok: easeOfUse >= 1 && easeOfUse <= 5, q: 'easeOfUse', msg: 'Vui lòng chấm điểm độ dễ sử dụng (Câu 3).' },
      { ok: usefulness >= 1 && usefulness <= 5, q: 'usefulness', msg: 'Vui lòng chấm điểm tính thiết thực (Câu 4).' },
      {
        ok: confidenceBefore >= 1 && confidenceBefore <= 5 && confidenceAfter >= 1 && confidenceAfter <= 5,
        q: 'confidence',
        msg: 'Vui lòng chọn đủ mức tự tin Trước và Sau khi dùng CySafe (Câu 5).',
      },
      { ok: Boolean(ruleRecall), q: 'ruleRecall', msg: 'Vui lòng cho biết mức độ nhớ quy tắc (Câu 6).' },
    ].find((step) => !step.ok);

    if (missing) {
      showToast(missing.msg, 'warn', { title: 'Thiếu thông tin bắt buộc' });
      form.querySelector(`[data-q="${missing.q}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const entry = {
      group,
      channel,
      easeOfUse,
      usefulness,
      confidenceBefore,
      confidenceAfter,
      ruleRecall,
      helpfulFeatures,
      comment,
      author,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    saveSurveyResponse(entry);
    trackCommunityEvent(COMMUNITY_EVENTS.SURVEY_SUBMITTED, {
      group,
      easeOfUse,
      usefulness,
      improved: confidenceAfter > confidenceBefore,
    });
    showToast('Cảm ơn bạn đã đóng góp ý kiến cho CySafe Vietnam!', 'success', { title: 'Đã ghi nhận khảo sát' });

    const nextStats = computeSurveyStats(getStoredResponses());
    const shell = document.getElementById('survey-shell');
    if (shell) {
      shell.innerHTML = `
        <div class="survey-card survey-thanks-card">
          <div class="survey-thanks-icon">${icon('check-circle', 44)}</div>
          <h2>Cảm ơn bạn đã hoàn thành khảo sát!</h2>
          <p>Phản hồi của bạn đã được ghi nhận và cập nhật ngay vào bảng tổng hợp cộng đồng (hiện có <strong>${nextStats.total}</strong> phiếu đánh giá hợp lệ).</p>
          <div class="survey-thanks-actions">
            <button type="button" class="btn btn-primary btn-lg" id="survey-view-results-after">
              ${icon('bar-chart', 20)} Xem trang tổng hợp kết quả
            </button>
            <button type="button" class="btn btn-secondary" id="survey-submit-another">
              ${icon('refresh', 18)} Gửi thêm phản hồi khác
            </button>
          </div>
        </div>
      `;
      document.getElementById('survey-view-results-after')?.addEventListener('click', () => {
        onNavigate('survey-results');
      });
      document.getElementById('survey-submit-another')?.addEventListener('click', () => {
        renderSurveyPage({ onNavigate });
      });
    }
  });
}

function renderBarRows(items, accentClass = '') {
  return `
    <div class="results-bar-list">
      ${items
        .map(
          (item) => `
        <div class="results-bar-item">
          <div class="results-bar-head">
            <span class="results-bar-label">${escapeHtml(item.label)}</span>
            <span class="results-bar-val"><strong>${item.pct}%</strong> (${item.count})</span>
          </div>
          <div class="results-bar-track">
            <div class="results-bar-fill ${accentClass}" style="width: ${Math.min(100, item.pct)}%"></div>
          </div>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

export function renderSurveyResultsPage({ onNavigate }) {
  const container = document.getElementById('page-survey-results');
  if (!container) return;

  const stats = computeSurveyStats(getStoredResponses());
  const counters = getCommunityCounters();
  const pledges = 300 + (counters[COMMUNITY_EVENTS.PLEDGE_SIGNED] || 0);
  const labs = 200 + (counters[COMMUNITY_EVENTS.LAB_SCENARIO_COMPLETED] || 0);
  const quizzes = 300 + (counters[COMMUNITY_EVENTS.QUIZ_COMPLETED] || 0);

  const pct = (c) => (stats.total ? roundTo((c / stats.total) * 100, 1) : 0);
  const ruleItems = [
    { label: 'Nhớ rõ & áp dụng được ngay', count: stats.ruleDist.full, pct: pct(stats.ruleDist.full) },
    { label: 'Nhớ phần lớn ý chính', count: stats.ruleDist.partial, pct: pct(stats.ruleDist.partial) },
    { label: 'Chưa nhớ rõ, cần xem lại', count: stats.ruleDist.not_yet, pct: pct(stats.ruleDist.not_yet) },
  ];

  const sortedFeatures = [...stats.features].sort((a, b) => b.count - a.count);

  container.innerHTML = `
    <section class="page-hero">
      <div class="container">
        <div class="section-header" style="margin-bottom: 0;">
          <span class="badge badge-cyan">${icon('bar-chart', 16)} BÁO CÁO TÁC ĐỘNG CỘNG ĐỒNG</span>
          <h1>Tổng hợp Kết quả <span class="text-gradient">Khảo sát CySafe</span></h1>
          <p>
            Tổng hợp từ <strong>${stats.total}</strong> phiếu khảo sát hợp lệ
            ${stats.localCount > 0 ? `(gồm 148 phiếu giai đoạn đầu + <strong>${stats.localCount}</strong> phiếu mới gửi trên trình duyệt này)` : '(thu thập qua trang web, Fanpage, mã QR và các buổi hướng dẫn trực tiếp)'}.
          </p>
          <div class="survey-hero-actions">
            <button type="button" class="btn btn-primary btn-sm" id="results-goto-survey">
              ${icon('pen', 16)} Tham gia khảo sát
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="section" style="padding-top: var(--space-xl);">
      <div class="container">
        <!-- 4 KPI nổi bật -->
        <div class="results-kpi-grid">
          <div class="results-kpi-card">
            <div class="results-kpi-label">Tổng phiếu hợp lệ</div>
            <div class="results-kpi-num">${stats.total}</div>
            <div class="results-kpi-sub">4 nhóm đối tượng cộng đồng</div>
          </div>
          <div class="results-kpi-card">
            <div class="results-kpi-label">Thấy trang web dễ dùng</div>
            <div class="results-kpi-num is-safe">${stats.easePositivePct}%</div>
            <div class="results-kpi-sub">${stats.easePositiveCount}/${stats.total} phiếu (TB ${stats.easeAvg}/5)</div>
          </div>
          <div class="results-kpi-card">
            <div class="results-kpi-label">Thấy nội dung thiết thực</div>
            <div class="results-kpi-num is-cyan">${stats.usefulPositivePct}%</div>
            <div class="results-kpi-sub">${stats.usefulPositiveCount}/${stats.total} phiếu (TB ${stats.usefulAvg}/5)</div>
          </div>
          <div class="results-kpi-card">
            <div class="results-kpi-label">Tự tin hơn sau khi dùng</div>
            <div class="results-kpi-num is-blue">${stats.confidenceImprovedPct}%</div>
            <div class="results-kpi-sub">${stats.confidenceImprovedCount}/${stats.total} phiếu (+${stats.confidenceDelta} điểm TB)</div>
          </div>
        </div>

        <!-- So sánh tự tin Trước vs Sau + Nhớ quy tắc -->
        <div class="results-grid">
          <div class="results-panel">
            <h3>${icon('shield-check', 20)} Mức tự tin Trước vs. Sau khi dùng CySafe</h3>
            <p class="results-panel-desc">Thang điểm tự đánh giá từ 1 (rất lo lắng) đến 5 (rất tự tin) khi gặp tình huống nghi lừa đảo.</p>
            <div class="results-confidence-compare">
              <div class="conf-row">
                <div class="conf-meta">
                  <span>Trước khi sử dụng</span>
                  <strong>${stats.confidenceBeforeAvg} / 5</strong>
                </div>
                <div class="results-bar-track">
                  <div class="results-bar-fill is-muted" style="width: ${(stats.confidenceBeforeAvg / 5) * 100}%"></div>
                </div>
              </div>
              <div class="conf-row">
                <div class="conf-meta">
                  <span>Sau khi sử dụng</span>
                  <strong class="text-safe">${stats.confidenceAfterAvg} / 5 (+${stats.confidenceDelta})</strong>
                </div>
                <div class="results-bar-track">
                  <div class="results-bar-fill is-safe" style="width: ${(stats.confidenceAfterAvg / 5) * 100}%"></div>
                </div>
              </div>
            </div>
            <div class="results-mini-pills">
              <span class="badge badge-safe">Tự tin hơn: ${stats.confidenceImprovedCount} (${stats.confidenceImprovedPct}%)</span>
              <span class="badge badge-cyan">Giữ nguyên: ${stats.confidenceUnchangedCount}</span>
            </div>
          </div>

          <div class="results-panel">
            <h3>${icon('brain', 20)} Ghi nhớ quy tắc “3 Không – 2 Phải – 1 Báo cáo”</h3>
            <p class="results-panel-desc"><strong>${stats.ruleRecallPct}%</strong> (${stats.ruleRecallCount}/${stats.total}) người tham gia nhớ được từ phần lớn đến trọn vẹn quy tắc.</p>
            ${renderBarRows(ruleItems, 'is-cyan')}
          </div>
        </div>

        <!-- Phân bố đối tượng, kênh & tính năng -->
        <div class="results-grid">
          <div class="results-panel">
            <h3>${icon('users', 20)} Cơ cấu nhóm đối tượng</h3>
            ${renderBarRows(stats.groups, 'is-blue')}
          </div>

          <div class="results-panel">
            <h3>${icon('megaphone', 20)} Kênh tiếp cận dự án</h3>
            ${renderBarRows(stats.channels, 'is-cyan')}
          </div>
        </div>

        <div class="results-panel" style="margin-bottom: var(--space-xl);">
          <h3>${icon('sparkles', 20)} Tính năng được đánh giá hữu ích nhất (chọn nhiều)</h3>
          <p class="results-panel-desc">Phòng Lab mô phỏng và Công cụ quét link dẫn đầu về mức độ hữu ích thực tiễn.</p>
          ${renderBarRows(sortedFeatures, 'is-safe')}
        </div>

        <!-- Bối cảnh lan toả -->
        <div class="results-context-strip">
          <div class="results-context-title">${icon('globe', 18)} Đối chiếu số liệu lan toả thực tế của dự án</div>
          <div class="results-context-metrics">
            <span><strong>&gt;3.000</strong> lượt truy cập web</span>
            <span><strong>~${pledges}</strong> cam kết công dân số</span>
            <span><strong>&gt;${labs}</strong> tình huống Phòng Lab</span>
            <span><strong>&gt;${quizzes}</strong> bài kiểm tra CSI</span>
            <span><strong>~4.000</strong> lượt truy cập Fanpage</span>
          </div>
        </div>

        <!-- Nhận xét người dùng -->
        <div class="results-panel">
          <h3>${icon('message', 20)} Phản hồi tiêu biểu từ người dùng</h3>
          <div class="results-comment-list">
            ${stats.comments
              .map(
                (c) => `
              <article class="results-comment-card">
                <div class="results-comment-head">
                  <div>
                    <strong>${escapeHtml(c.author)}</strong>
                    <span class="results-comment-group">• ${escapeHtml(c.groupLabel)}</span>
                  </div>
                  <div class="results-comment-meta">
                    ${c.isBaseline ? '' : '<span class="badge badge-safe">Mới gửi</span>'}
                    <span>${escapeHtml(c.createdAt)}</span>
                  </div>
                </div>
                <p>“${escapeHtml(c.comment)}”</p>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>
  `;

  document.getElementById('results-goto-survey')?.addEventListener('click', () => {
    onNavigate('survey');
  });
}
