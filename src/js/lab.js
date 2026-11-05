/**
 * CySafe Vietnam - Phân hệ Phòng Lab Mô phỏng Thực chiến Đa kênh (#page-lab)
 * Chuẩn hóa theo 5 giao diện mô phỏng thực tế:
 *   1. SMS: Số điện thoại, Brandname (nếu có), Tin nhắn (thời gian gửi, nội dung), lựa chọn câu trả lời ngay trong khung chat.
 *   2. Chat: Tên người dùng, Ảnh đại diện, Trạng thái hoạt động, Nút gọi & Call Video, Tin nhắn (thời gian gửi, nội dung), lựa chọn câu trả lời trong khung chat kèm hoạt ảnh đang phản hồi.
 *   3. Call: Số điện thoại, Nội dung thoại, khung lựa chọn câu trả lời ở ngay dưới.
 *   4. Call Video: Tên người dùng, Ảnh đại diện, Mô tả ngắn hình ảnh camera đối phương, Nội dung thoại, khung lựa chọn câu trả lời ở ngay dưới.
 *   5. Trình duyệt: Địa chỉ URL, Tên trang web, Hàm tải giao diện (mỗi trang web định nghĩa một biến riêng), khung lựa chọn ở ngay dưới.
 */

import { LAB_SCENARIOS } from '../data/labScenariosData.js';
import { sound } from './audio.js';
import { showToast } from './toast.js';
import { icon } from './icons.js';
import { trackCommunityEvent, COMMUNITY_EVENTS } from './analytics.js';

const CHANNEL_META = {
  all: { label: 'Tất cả kênh', shortLabel: 'Tất cả', iconName: 'layers', emoji: '🌐' },
  sms: { label: 'Tin nhắn SMS', shortLabel: 'SMS', iconName: 'message', emoji: '💬' },
  chat: { label: 'Tin nhắn Chat', shortLabel: 'Chat', iconName: 'message', emoji: '📱' },
  call: { label: 'Cuộc gọi thoại (Call)', shortLabel: 'Call', iconName: 'phone', emoji: '📞' },
  video_call: { label: 'Gọi Video (Call Video)', shortLabel: 'Call Video', iconName: 'video', emoji: '📹' },
};

const DIFFICULTY_META = {
  all: { label: 'Tất cả độ khó', badgeClass: '' },
  easy: { label: 'Dễ', badgeClass: 'lab-diff-easy' },
  medium: { label: 'Trung bình', badgeClass: 'lab-diff-medium' },
  hard: { label: 'Khó', badgeClass: 'lab-diff-hard' },
};

const TARGET_GROUP_META = {
  elderly: 'Người cao tuổi',
  parents: 'Phụ huynh & Gia đình',
  workers: 'Người lao động & Công sở',
  youth: 'Thanh niên & Sinh viên',
};

const LEGACY_SCENARIO_ALIASES = {
  'phish-sms-1': 'sms-brandname-bank',
  'phish-email-1': 'sms-brandname-bank',
  'phish-email-2': 'chat-vneid-apk',
  'email-hr-salary-phish': 'email-tax-refund-malware',
  'chat-telegram-job': 'chat-parttime-task',
  'videocall-deepfake-family': 'zalo-deepfake-mom',
  'videocall-deepfake-relative': 'zalo-deepfake-mom',
  'videocall-deepfake-police': 'video-fake-police-a05',
  'videocall-police-scam': 'video-fake-police-a05',
};

// Trạng thái nội bộ của Phòng Lab
const labState = {
  channelFilter: 'all',
  difficultyFilter: 'all',
  activeScenarioId: LAB_SCENARIOS[0].id,
  currentNodeId: LAB_SCENARIOS[0].initialNode,
  stepHistory: [], // [{ nodeId, choiceText, replyTime }]
  pendingReplyText: null, // Hiển thị bong bóng vừa chọn trong lúc chờ hoạt ảnh phản hồi
  discoveredClues: new Set(), // Set<clueId>
  activeCluePopover: null, // { id, label, explanation }
  activeOutcome: null, // outcome object khi chạm kết cục
  completedScenarios: new Set(), // Set<scenarioId>
  isTransitioning: false,
  transitionTimerId: null,
  videoMicMuted: false,
  videoCamOff: false,
  callSpeakerOn: true,
  callSeconds: 8,
  callTimerId: null,
  onRouteParamChange: null,
};

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function getActiveScenario() {
  return LAB_SCENARIOS.find(s => s.id === labState.activeScenarioId) || LAB_SCENARIOS[0];
}

export function resolveScenarioId(rawId) {
  if (!rawId) return null;
  const mapped = LEGACY_SCENARIO_ALIASES[rawId] || rawId;
  const found = LAB_SCENARIOS.find(s => s.id === mapped);
  return found ? found.id : null;
}

function stopLabTimers() {
  sound.stopPhoneRing();
  if (labState.callTimerId) {
    clearInterval(labState.callTimerId);
    labState.callTimerId = null;
  }
  if (labState.transitionTimerId) {
    clearTimeout(labState.transitionTimerId);
    labState.transitionTimerId = null;
  }
}

function startLabCallTimerIfNeeded(scenario) {
  stopLabTimers();
  if ((scenario.channel === 'call' || scenario.channel === 'video_call') && !labState.activeOutcome) {
    labState.callTimerId = setInterval(() => {
      labState.callSeconds += 1;
      const timerEl = document.getElementById('lab-live-call-timer');
      if (timerEl) {
        const mins = String(Math.floor(labState.callSeconds / 60)).padStart(2, '0');
        const secs = String(labState.callSeconds % 60).padStart(2, '0');
        timerEl.textContent = `${mins}:${secs}`;
      }
    }, 1000);
  }
}

export function cleanupLabPage() {
  stopLabTimers();
  closeLabOutcomeModal({ restoreFocus: false });
}

function resetScenarioRuntime(scenario) {
  stopLabTimers();
  labState.currentNodeId = scenario.initialNode;
  labState.stepHistory = [];
  labState.pendingReplyText = null;
  labState.discoveredClues = new Set();
  labState.activeCluePopover = null;
  labState.activeOutcome = null;
  labState.isTransitioning = false;
  labState.videoMicMuted = false;
  labState.videoCamOff = false;
  labState.callSpeakerOn = true;
  labState.callSeconds = 8;
  startLabCallTimerIfNeeded(scenario);
}

/**
 * Chia sẻ tình huống theo đúng định dạng chuẩn
 */
export async function shareLabScenario(scenarioId) {
  const scenario = LAB_SCENARIOS.find(s => s.id === scenarioId) || getActiveScenario();
  const diffLabel = DIFFICULTY_META[scenario.difficulty]?.label || 'Trung bình';
  const shareUrl = `https://cysafe-website.vercel.app/#/lab?scenario=${encodeURIComponent(scenario.id)}`;
  const shareMessage = `Tôi vừa thử sức với tình huống lừa đảo ${scenario.title} (Độ khó: ${diffLabel}) tại Phòng Lab CySafe Vietnam. Bạn có nhận ra hết các điểm bất thường không? Thử ngay tại: ${shareUrl} #CySafeVietnam`;

  if (navigator.share) {
    try {
      await navigator.share({
        title: `Phòng Lab CySafe Vietnam — ${scenario.title}`,
        text: shareMessage,
        url: shareUrl,
      });
      showToast('Đã chia sẻ tình huống thành công! Cảm ơn bạn đã lan tỏa kỹ năng phòng vệ số.', 'success', {
        title: 'Chia sẻ thành công',
      });
      trackCommunityEvent(COMMUNITY_EVENTS.CONTENT_SHARED, {
        kind: `lab_${scenario.id}`,
        method: 'web_share',
      });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }

  let copied = false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(shareMessage);
      copied = true;
    }
  } catch {
    copied = false;
  }

  if (!copied) {
    try {
      const ta = document.createElement('textarea');
      ta.value = shareMessage;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      copied = document.execCommand('copy');
      ta.remove();
    } catch {
      copied = false;
    }
  }

  trackCommunityEvent(COMMUNITY_EVENTS.CONTENT_SHARED, {
    kind: `lab_${scenario.id}`,
    method: copied ? 'clipboard' : 'fallback',
  });

  showToast(
    `Đã sao chép liên kết & thông điệp tình huống "${scenario.title}" vào bộ nhớ tạm! Hãy dán (Ctrl+V) để đố bạn bè và người thân.`,
    'success',
    { title: 'Đã sao chép Deep Link' }
  );
}

/**
 * Khởi tạo hoặc cập nhật trang Phòng Lab (#page-lab)
 */
export function initLabModule({ scenarioId = null, onRouteParamChange = null } = {}) {
  if (onRouteParamChange) {
    labState.onRouteParamChange = onRouteParamChange;
  }

  const resolvedId = resolveScenarioId(scenarioId);
  if (resolvedId) {
    labState.activeScenarioId = resolvedId;
    const targetScenario = getActiveScenario();
    if (labState.channelFilter !== 'all' && labState.channelFilter !== targetScenario.channel) {
      labState.channelFilter = 'all';
    }
    if (labState.difficultyFilter !== 'all' && labState.difficultyFilter !== targetScenario.difficulty) {
      labState.difficultyFilter = 'all';
    }
  }

  const currentScenario = getActiveScenario();
  resetScenarioRuntime(currentScenario);

  if (labState.onRouteParamChange) {
    labState.onRouteParamChange({ scenario: currentScenario.id });
  }

  renderLabPage();
}

export function selectLabScenarioById(scenarioId, { updateUrl = true, scrollWorkspace = false } = {}) {
  const resolvedId = resolveScenarioId(scenarioId);
  if (!resolvedId) return;

  labState.activeScenarioId = resolvedId;
  const scenario = getActiveScenario();
  resetScenarioRuntime(scenario);

  if (updateUrl && labState.onRouteParamChange) {
    labState.onRouteParamChange({ scenario: scenario.id });
  }

  renderLabPage();

  if (scrollWorkspace) {
    const ws = document.getElementById('lab-workspace-anchor');
    ws?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function getFilteredScenarios() {
  return LAB_SCENARIOS.filter(item => {
    const matchChannel = labState.channelFilter === 'all' || item.channel === labState.channelFilter;
    const matchDiff = labState.difficultyFilter === 'all' || item.difficulty === labState.difficultyFilter;
    return matchChannel && matchDiff;
  });
}

/**
 * Render toàn bộ giao diện #page-lab
 */
export function renderLabPage() {
  const root = document.getElementById('page-lab');
  if (!root) return;

  const filteredScenarios = getFilteredScenarios();
  const activeScenario = getActiveScenario();

  const channelCounts = {
    all: LAB_SCENARIOS.length,
    sms: LAB_SCENARIOS.filter(s => s.channel === 'sms').length,
    chat: LAB_SCENARIOS.filter(s => s.channel === 'chat').length,
    call: LAB_SCENARIOS.filter(s => s.channel === 'call').length,
    video_call: LAB_SCENARIOS.filter(s => s.channel === 'video_call').length,
  };

  const diffCounts = {
    all: LAB_SCENARIOS.length,
    easy: LAB_SCENARIOS.filter(s => s.difficulty === 'easy').length,
    medium: LAB_SCENARIOS.filter(s => s.difficulty === 'medium').length,
    hard: LAB_SCENARIOS.filter(s => s.difficulty === 'hard').length,
  };

  root.innerHTML = `
    <div class="container lab-page-container">
      <!-- TIÊU ĐỀ TRANG -->
      <div class="section-header" style="padding-top:var(--space-xl)">
        <h2>Phòng Lab <span class="text-gradient">Mô Phỏng Thực Chiến</span></h2>
        <p>Trải nghiệm trực tiếp trên các giao diện chuẩn hóa (<strong>SMS, Chat, Call, Call Video & Trình duyệt</strong>): bấm vào chi tiết khả nghi để vạch trần điểm bất thường và lựa chọn phản hồi ngay trong tình huống.</p>
      </div>

      <!-- THANH BỘ LỌC KÉP (LOẠI HÌNH KÊNH & ĐỘ KHÓ) -->
      <div class="lab-dual-filter-bar" role="region" aria-label="Bộ lọc kịch bản mô phỏng">
        <div class="lab-filter-group">
          <span class="lab-filter-label">${icon('layers', 16)} Giao diện:</span>
          <div class="lab-filter-pills" role="tablist" aria-label="Lọc theo giao diện mô phỏng">
            ${Object.entries(CHANNEL_META)
              .map(([key, meta]) => {
                const isActive = labState.channelFilter === key;
                return `
                  <button
                    type="button"
                    role="tab"
                    aria-selected="${isActive}"
                    class="lab-filter-pill ${isActive ? 'active' : ''}"
                    data-filter-channel="${key}"
                  >
                    <span aria-hidden="true">${meta.emoji}</span>
                    <span>${meta.shortLabel}</span>
                    <span class="lab-pill-count">${channelCounts[key] ?? 0}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>

        <div class="lab-filter-group">
          <span class="lab-filter-label">${icon('target', 16)} Độ khó:</span>
          <div class="lab-filter-pills" role="tablist" aria-label="Lọc theo mức độ khó">
            ${Object.entries(DIFFICULTY_META)
              .map(([key, meta]) => {
                const isActive = labState.difficultyFilter === key;
                return `
                  <button
                    type="button"
                    role="tab"
                    aria-selected="${isActive}"
                    class="lab-filter-pill ${meta.badgeClass} ${isActive ? 'active' : ''}"
                    data-filter-difficulty="${key}"
                  >
                    <span>${meta.label}</span>
                    <span class="lab-pill-count">${diffCounts[key] ?? 0}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
      </div>

      <!-- DANH SÁCH THẺ TÌNH HUỐNG -->
      ${
        filteredScenarios.length > 0
          ? `
        <div class="lab-scenario-grid" role="list" aria-label="Danh sách tình huống lừa đảo">
          ${filteredScenarios.map(scenario => renderScenarioCardHTML(scenario, activeScenario.id)).join('')}
        </div>
      `
          : `
        <div class="lab-empty-filter">
          <p>Không có tình huống nào khớp với tổ hợp bộ lọc hiện tại.</p>
          <button type="button" class="btn btn-secondary" id="btn-lab-reset-filters">
            Hiển thị tất cả ${LAB_SCENARIOS.length} tình huống
          </button>
        </div>
      `
      }

      <!-- KHÔNG GIAN TƯƠNG TÁC 2 CỘT (.lab-workspace) -->
      <div id="lab-workspace-anchor" class="lab-workspace-anchor"></div>
      <div class="lab-workspace" id="lab-workspace">
        ${renderWorkspaceInnerHTML(activeScenario)}
      </div>
    </div>

    <!-- POPUP TỔNG KẾT KẾT CỤC CHUẨN HÓA (#lab-outcome-modal) -->
    ${renderOutcomeModalHTML(activeScenario)}
  `;

  bindLabTopEvents(root);
  bindWorkspaceEvents(root, activeScenario);
}

function renderScenarioCardHTML(scenario, activeId) {
  const isSelected = scenario.id === activeId;
  const chMeta = CHANNEL_META[scenario.channel] || CHANNEL_META.sms;
  const diffMeta = DIFFICULTY_META[scenario.difficulty] || DIFFICULTY_META.medium;
  const isDone = labState.completedScenarios.has(scenario.id);

  return `
    <article
      class="lab-scenario-card ${isSelected ? 'active' : ''} ${isDone ? 'completed' : ''}"
      role="listitem"
      tabindex="0"
      data-scenario-card="${scenario.id}"
      aria-label="Tình huống: ${escapeHtml(scenario.title)} — Kênh ${escapeHtml(scenario.appSubType)} — Độ khó ${diffMeta.label}"
    >
      <div class="lab-card-top">
        <span class="lab-channel-tag channel-${scenario.channel}">
          <span aria-hidden="true">${chMeta.emoji}</span>
          <span>${escapeHtml(scenario.appSubType)}</span>
        </span>
        <span class="lab-difficulty-tag ${diffMeta.badgeClass}">
          ${diffMeta.label}
        </span>
      </div>

      <h3 class="lab-card-title">${escapeHtml(scenario.title)}</h3>
      <p class="lab-card-summary">${escapeHtml(scenario.summary)}</p>

      <div class="lab-card-footer">
        <div class="lab-card-metrics">
          <span class="lab-metric-chip" title="Số điểm bất thường cần tìm">
            🚩 ${scenario.clues.length} điểm bất thường
          </span>
          ${isDone ? `<span class="lab-metric-chip done">✓ Đã hoàn thành</span>` : ''}
        </div>

        <div class="lab-card-actions">
          <button
            type="button"
            class="lab-card-share-btn"
            data-share-scenario="${scenario.id}"
            title="Chia sẻ tình huống này"
            aria-label="Chia sẻ tình huống ${escapeHtml(scenario.title)}"
          >
            ${icon('share', 15)}
            <span>Chia sẻ</span>
          </button>
          <span class="lab-card-play-state">
            ${isSelected ? '▶ Đang mở' : 'Thực hành →'}
          </span>
        </div>
      </div>
    </article>
  `;
}

/**
 * Render phần nội dung bên trong .lab-workspace (Cột trái + Cột phải)
 */
function renderWorkspaceInnerHTML(scenario) {
  const chMeta = CHANNEL_META[scenario.channel] || CHANNEL_META.sms;
  const diffMeta = DIFFICULTY_META[scenario.difficulty] || DIFFICULTY_META.medium;
  const targetLabel = TARGET_GROUP_META[scenario.targetGroup] || 'Mọi công dân';
  const totalClues = scenario.clues.length;
  const foundCount = labState.discoveredClues.size;
  const progressPercent = totalClues > 0 ? Math.round((foundCount / totalClues) * 100) : 0;
  const currentNode = scenario.nodes[labState.currentNodeId] || scenario.nodes[scenario.initialNode];
  const stepNumber = labState.stepHistory.length + 1;
  const canUndo = labState.stepHistory.length > 0 || Boolean(labState.activeOutcome);
  const isBrowserView = Boolean(currentNode.browserPage);

  return `
    <!-- CỘT TRÁI: THÔNG TIN TÌNH HUỐNG, TIẾN ĐỘ SĂN ĐIỂM BẤT THƯỜNG & ĐIỀU KHIỂN -->
    <aside class="lab-info-col" aria-label="Bảng thông tin và phân tích điểm bất thường">
      <!-- Khối 1: Thông tin kịch bản -->
      <div class="lab-panel-card lab-scenario-brief">
        <div class="lab-brief-badges">
          <span class="lab-channel-tag channel-${scenario.channel}">
            ${isBrowserView ? '🌐 Trình duyệt Web' : `${chMeta.emoji} ${escapeHtml(scenario.appSubType)}`}
          </span>
          <span class="lab-difficulty-tag ${diffMeta.badgeClass}">
            Độ khó: ${diffMeta.label}
          </span>
          <span class="lab-target-tag">
            🎯 ${escapeHtml(targetLabel)}
          </span>
        </div>
        <h3 class="lab-brief-title">${escapeHtml(scenario.title)}</h3>
        <p class="lab-brief-desc">${escapeHtml(scenario.summary)}</p>
      </div>

      <!-- Khối 2: Săn điểm bất thường (Spot the Red Flags) -->
      <div class="lab-panel-card lab-clues-box">
        <div class="lab-clues-header">
          <div>
            <h4 class="lab-panel-heading">🔍 Săn Điểm Bất Thường</h4>
            <p class="lab-clues-status-text">
              Điểm bất thường đã phát hiện: <strong>${foundCount} / ${totalClues}</strong>
            </p>
          </div>
          <button
            type="button"
            class="btn btn-sm lab-hint-btn"
            id="btn-lab-hint"
            aria-label="Gợi ý làm nhấp nháy vị trí điểm bất thường trên màn hình"
            ${foundCount >= totalClues ? 'disabled' : ''}
          >
            💡 Gợi ý (Hint)
          </button>
        </div>

        <div class="lab-progress-track" role="progressbar" aria-valuenow="${foundCount}" aria-valuemin="0" aria-valuemax="${totalClues}">
          <div class="lab-progress-fill" style="width: ${progressPercent}%"></div>
        </div>

        <ul class="lab-discovered-list" aria-live="polite">
          ${scenario.clues
            .map((clue, idx) => {
              const isFound = labState.discoveredClues.has(clue.id);
              if (isFound) {
                return `
                  <li class="lab-clue-item found" data-focus-clue="${clue.id}" tabindex="0" role="button" aria-label="Xem lại dấu hiệu: ${escapeHtml(clue.label)}">
                    <div class="lab-clue-item-title">
                      <span class="lab-clue-badge-found">🚩 Dấu hiệu #${idx + 1}</span>
                      <strong>${escapeHtml(clue.label)}</strong>
                    </div>
                    <p class="lab-clue-item-exp">${escapeHtml(clue.explanation)}</p>
                  </li>
                `;
              }
              return `
                <li class="lab-clue-item locked">
                  <span class="lab-clue-lock-icon" aria-hidden="true">🔒</span>
                  <span>Dấu hiệu bất thường #${idx + 1} — <em>Bấm trực tiếp vào chi tiết đáng ngờ trên màn hình thiết bị</em></span>
                </li>
              `;
            })
            .join('')}
        </ul>
      </div>

      <!-- Khối 3: Thanh điều khiển nhanh tình huống (Undo / Reset / Share) -->
      <div class="lab-panel-card lab-controls-card">
        <div class="lab-roleplay-header">
          <h4 class="lab-panel-heading">🧭 Điều Khiển Tình Huống</h4>
          <span class="lab-step-pill">Bước ${stepNumber}</span>
        </div>
        <p class="lab-roleplay-prompt">
          ${
            scenario.channel === 'sms' || scenario.channel === 'chat'
              ? isBrowserView
                ? 'Bạn đã mở liên kết sang trình duyệt. Hãy kiểm tra kỹ trang web và chọn hành động ở khung ngay bên dưới màn hình trình duyệt.'
                : 'Lựa chọn câu trả lời trực tiếp ngay bên trong khung tin nhắn trên màn hình thiết bị.'
              : 'Chọn câu trả lời ứng phó tại khung lựa chọn ngay bên dưới màn hình cuộc gọi.'
          }
        </p>
        <div class="lab-roleplay-controls">
          <button
            type="button"
            class="btn btn-sm btn-secondary"
            id="btn-lab-undo"
            aria-label="Lùi lại 1 bước quyết định trước đó"
            ${!canUndo ? 'disabled' : ''}
          >
            ${icon('undo', 16)}
            <span>Lùi lại 1 bước</span>
          </button>
          <button
            type="button"
            class="btn btn-sm btn-secondary"
            id="btn-lab-reset"
            aria-label="Chơi lại tình huống này từ đầu"
          >
            🔄 <span>Chơi lại từ đầu</span>
          </button>
          <button
            type="button"
            class="btn btn-sm btn-primary"
            id="btn-lab-share-sidebar"
            aria-label="Chia sẻ tình huống này cho bạn bè và người thân"
          >
            ${icon('share', 16)}
            <span>Chia sẻ tình huống</span>
          </button>
        </div>
      </div>
    </aside>

    <!-- CỘT PHẢI: MÀN HÌNH THIẾT BỊ TƯƠNG TÁC (.lab-device-viewport) -->
    <div class="lab-device-col">
      <!-- Thanh công cụ phía trên đỉnh màn hình mô phỏng -->
      <div class="lab-device-toolbar">
        <div class="lab-toolbar-status">
          <span class="lab-pulse-indicator" aria-hidden="true"></span>
          <span>Điểm bất thường đã phát hiện: <strong>${foundCount} / ${totalClues}</strong></span>
        </div>

        <div class="lab-toolbar-actions">
          <button
            type="button"
            class="lab-toolbar-btn"
            id="btn-lab-sound"
            aria-label="Bật hoặc tắt hiệu ứng âm thanh mô phỏng"
            aria-pressed="${!sound.isMuted}"
          >
            ${sound.isMuted ? '🔇 Tắt tiếng' : '🔊 Âm thanh'}
          </button>
          <button
            type="button"
            class="lab-toolbar-btn lab-toolbar-share"
            id="btn-lab-share-toolbar"
            aria-label="Chia sẻ đường dẫn trực tiếp tới tình huống này"
          >
            ${icon('share', 15)}
            <span>Chia sẻ tình huống</span>
          </button>
        </div>
      </div>

      <!-- Khung Viewport thiết bị ảo theo đúng 5 Giao diện chuẩn hóa -->
      <div class="lab-device-viewport channel-viewport-${isBrowserView ? 'browser' : scenario.channel}" id="lab-device-viewport">
        <div class="lab-interactive-banner">
          <span>👆 <strong>Mẹo tương tác:</strong> Bấm trực tiếp vào các vùng chữ/chi tiết khả nghi trên màn hình để vạch trần dấu hiệu lừa đảo!</span>
        </div>

        ${renderStandardizedInterface(scenario, currentNode)}

        ${renderCluePopoverHTML(scenario)}
      </div>
    </div>
  `;
}

/**
 * Render Popover giải thích ngay khi người dùng bấm vào một điểm bất thường
 */
function renderCluePopoverHTML(scenario) {
  if (!labState.activeCluePopover) return '';
  const clue = labState.activeCluePopover;
  const totalClues = scenario.clues.length;
  const foundCount = labState.discoveredClues.size;

  return `
    <div class="lab-clue-popover" role="status" aria-live="assertive">
      <div class="lab-clue-popover-header">
        <span class="lab-clue-popover-badge">
          🚩 Điểm bất thường (${foundCount}/${totalClues}) • +10 điểm nhận thức
        </span>
        <button
          type="button"
          class="lab-clue-popover-close"
          id="btn-close-clue-popover"
          aria-label="Đóng giải thích điểm bất thường"
        >✕</button>
      </div>
      <h5 class="lab-clue-popover-title">${escapeHtml(clue.label)}</h5>
      <p class="lab-clue-popover-desc">${escapeHtml(clue.explanation)}</p>
    </div>
  `;
}

/**
 * Điều phối render 1 trong 5 giao diện chuẩn hóa:
 *   - Nếu node hiện tại có `browserPage` -> Giao diện Trình duyệt (URL, Tên trang web, Hàm tải giao diện) + Khung lựa chọn ngay dưới
 *   - `sms` -> Giao diện SMS (Số điện thoại, Brandname nếu có, Tin nhắn thời gian + nội dung, lựa chọn câu trả lời trong khung chat)
 *   - `chat` -> Giao diện Chat (Tên người dùng, Ảnh đại diện, Trạng thái hoạt động, Nút gọi & call video, Tin nhắn thời gian + nội dung, lựa chọn câu trả lời trong khung chat + hoạt ảnh đang phản hồi)
 *   - `call` -> Giao diện Call (Số điện thoại, Nội dung thoại) + Khung lựa chọn câu trả lời ngay dưới
 *   - `video_call` -> Giao diện Call Video (Tên người dùng, Ảnh đại diện, Mô tả ngắn camera đối phương, Nội dung thoại) + Khung lựa chọn câu trả lời ngay dưới
 */
function renderStandardizedInterface(scenario, currentNode) {
  if (currentNode.browserPage) {
    return renderBrowserTemplate(scenario, currentNode);
  }
  if (scenario.channel === 'sms') {
    return renderSmsTemplate(scenario, currentNode);
  }
  if (scenario.channel === 'chat') {
    return renderChatTemplate(scenario, currentNode);
  }
  if (scenario.channel === 'call') {
    return renderCallTemplate(scenario, currentNode);
  }
  return renderVideoCallTemplate(scenario, currentNode);
}

/**
 * Xây dựng lịch sử luồng tin nhắn tích lũy qua các bước trong SMS hoặc Chat
 */
function buildConversationTurns(scenario) {
  const turns = [];
  for (const step of labState.stepHistory) {
    const node = scenario.nodes[step.nodeId];
    if (node && Array.isArray(node.messages)) {
      turns.push({ type: 'incoming_batch', messages: node.messages, isPast: true });
    }
    if (step.choiceText) {
      turns.push({ type: 'outgoing_reply', text: step.choiceText, time: step.replyTime || 'Vừa xong' });
    }
  }

  const currentNode = scenario.nodes[labState.currentNodeId] || scenario.nodes[scenario.initialNode];
  if (currentNode && Array.isArray(currentNode.messages)) {
    turns.push({
      type: 'incoming_batch',
      messages: currentNode.messages,
      isPast: false,
      isFollowUp: labState.stepHistory.length > 0,
    });
  }

  if (labState.isTransitioning && labState.pendingReplyText) {
    turns.push({
      type: 'outgoing_reply',
      text: labState.pendingReplyText,
      time: 'Vừa xong',
    });
    turns.push({
      type: 'typing_indicator',
    });
  }

  return turns;
}

/**
 * Render khay lựa chọn câu trả lời NGAY TRONG KHUNG CHAT (dành cho SMS & Chat)
 */
function renderInChatChoicesHTML(currentNode, channelType) {
  if (labState.isTransitioning) {
    return `
      <div class="tpl-inchat-choices is-waiting" aria-live="polite">
        <div class="tpl-inchat-waiting-note">
          <span class="lab-typing-dots"><span></span><span></span><span></span></span>
          <span>Đang nhận phản hồi tiếp theo...</span>
        </div>
      </div>
    `;
  }

  return `
    <div class="tpl-inchat-choices channel-${channelType}" role="group" aria-label="Chọn câu trả lời trong khung chat">
      <div class="tpl-inchat-choices-header">
        <span>💬 Chọn câu trả lời của bạn:</span>
      </div>
      <div class="tpl-inchat-choices-list">
        ${currentNode.choices
          .map(
            (choice, idx) => `
          <button
            type="button"
            class="tpl-inchat-choice-btn"
            data-choice-index="${idx}"
            aria-label="Trả lời ${idx + 1}: ${escapeHtml(choice.text)}"
          >
            <span class="tpl-inchat-choice-chip">${String.fromCharCode(65 + idx)}</span>
            <span class="tpl-inchat-choice-text">${escapeHtml(choice.text)}</span>
            <span class="tpl-inchat-send-icon" aria-hidden="true">➤</span>
          </button>
        `
          )
          .join('')}
      </div>
    </div>
  `;
}

/**
 * Render khung lựa chọn câu trả lời Ở NGAY DƯỚI màn hình (dành cho Call, Call Video và Trình duyệt)
 */
function renderBelowScreenChoicesHTML(currentNode, promptLabel = 'Chọn cách phản hồi của bạn:') {
  const stepNumber = labState.stepHistory.length + 1;

  return `
    <div class="lab-below-choices-box" role="group" aria-label="Khung lựa chọn câu trả lời bước ${stepNumber}">
      <div class="lab-below-choices-header">
        <span class="lab-below-choices-title">🎯 ${escapeHtml(promptLabel)}</span>
        <span class="lab-step-pill">Bước ${stepNumber}</span>
      </div>
      <div class="lab-choices-list">
        ${currentNode.choices
          .map(
            (choice, idx) => `
          <button
            type="button"
            class="lab-choice-btn"
            data-choice-index="${idx}"
            aria-label="Lựa chọn ${idx + 1}: ${escapeHtml(choice.text)}"
          >
            <span class="lab-choice-letter">${String.fromCharCode(65 + idx)}</span>
            <span class="lab-choice-text">${escapeHtml(choice.text)}</span>
          </button>
        `
          )
          .join('')}
      </div>
    </div>
  `;
}

/**
 * 1. GIAO DIỆN CHUẨN HÓA: SMS
 * - Số điện thoại (scenario.phone)
 * - Brandname nếu có (scenario.brandname)
 * - Tin nhắn (thời gian gửi, nội dung)
 * - Lựa chọn câu trả lời ngay trong khung chat
 */
function renderSmsTemplate(scenario, currentNode) {
  const hasBrandname = Boolean(scenario.brandname && scenario.brandname.trim());
  const turns = buildConversationTurns(scenario);

  return `
    <div class="tpl-phone-shell tpl-sms">
      <!-- Thanh trạng thái điện thoại -->
      <div class="tpl-status-bar">
        <span>14:35</span>
        <div class="tpl-status-icons">
          <span>5G</span>
          <span>📶</span>
          <span>🔋 86%</span>
        </div>
      </div>

      <!-- SMS Header: Hiển thị rõ Brandname (nếu có) và Số điện thoại -->
      <div class="tpl-sms-header">
        <span class="tpl-back-arrow" aria-hidden="true">‹ Tin nhắn</span>
        <div class="tpl-sms-contact">
          <div class="tpl-sms-avatar">${hasBrandname ? '🏦' : '💬'}</div>
          ${
            hasBrandname
              ? `
            <div class="tpl-sms-brand-row">
              <span class="tpl-sms-brand-badge">Brandname</span>
              <strong class="tpl-sms-sender-name">${escapeHtml(scenario.brandname)}</strong>
            </div>
            <div class="tpl-sms-sender-sub">SĐT / Đầu số: ${escapeHtml(scenario.phone)}</div>
          `
              : `
            <div class="tpl-sms-sender-name">${escapeHtml(scenario.phone)}</div>
            <div class="tpl-sms-sender-sub">Tin nhắn SMS • Không có Brandname</div>
          `
          }
        </div>
        <span class="tpl-info-icon" aria-hidden="true">ⓘ</span>
      </div>

      <!-- Luồng tin nhắn SMS (Thời gian gửi + Nội dung) -->
      <div class="tpl-sms-stream" id="lab-chat-scroll-stream">
        ${turns
          .map(turn => {
            if (turn.type === 'incoming_batch') {
              return turn.messages
                .map(
                  msg => `
                <div class="tpl-sms-msg-group">
                  <div class="tpl-sms-time-divider">
                    <span>🕒 ${escapeHtml(msg.time)}</span>
                  </div>
                  <div class="tpl-sms-bubble incoming ${msg.isRealHistory ? 'real-msg' : ''} ${turn.isFollowUp ? 'step2-highlight' : ''}">
                    ${msg.contentHtml}
                  </div>
                </div>
              `
                )
                .join('');
            }
            if (turn.type === 'outgoing_reply') {
              return `
                <div class="tpl-sms-msg-group outgoing-group">
                  <div class="tpl-sms-time-divider">
                    <span>Bạn • ${escapeHtml(turn.time)}</span>
                  </div>
                  <div class="tpl-sms-bubble outgoing">
                    ${escapeHtml(turn.text)}
                  </div>
                </div>
              `;
            }
            if (turn.type === 'typing_indicator') {
              return `
                <div class="tpl-sms-bubble incoming tpl-typing-bubble" aria-live="polite">
                  <span class="lab-typing-dots"><span></span><span></span><span></span></span>
                  <span class="tpl-typing-text">Đang phản hồi...</span>
                </div>
              `;
            }
            return '';
          })
          .join('')}
      </div>

      <!-- Lựa chọn câu trả lời NGAY TRONG KHUNG CHAT -->
      ${renderInChatChoicesHTML(currentNode, 'sms')}
    </div>
  `;
}

/**
 * 2. GIAO DIỆN CHUẨN HÓA: CHAT
 * - Tên người dùng (scenario.username)
 * - Ảnh đại diện (scenario.avatar)
 * - Trạng thái hoạt động (scenario.status)
 * - Nút gọi (📞) và Call video (📹)
 * - Tin nhắn (thời gian gửi, nội dung)
 * - Lựa chọn câu trả lời trong khung chat + Hoạt ảnh đang phản hồi ngắn trước khi hiện phản hồi tiếp theo
 */
function renderChatTemplate(scenario, currentNode) {
  const turns = buildConversationTurns(scenario);

  return `
    <div class="tpl-phone-shell tpl-chat">
      <!-- Thanh trạng thái điện thoại -->
      <div class="tpl-status-bar">
        <span>15:10</span>
        <div class="tpl-status-icons">
          <span>Wi-Fi</span>
          <span>🔋 78%</span>
        </div>
      </div>

      <!-- Chat Header: Tên người dùng, Ảnh đại diện, Trạng thái hoạt động, Nút gọi & Call Video -->
      <div class="tpl-chat-header">
        <div class="tpl-chat-user">
          <div class="tpl-chat-avatar" aria-hidden="true">${escapeHtml(scenario.avatar || '👤')}</div>
          <div class="tpl-chat-user-info">
            <div class="tpl-chat-name-row">
              <strong>${escapeHtml(scenario.username)}</strong>
            </div>
            <div class="tpl-chat-status">
              <span class="tpl-online-dot"></span>
              <span>${escapeHtml(scenario.status)}</span>
            </div>
          </div>
        </div>
        <div class="tpl-chat-header-actions" role="group" aria-label="Công cụ cuộc gọi trong khung chat">
          <button
            type="button"
            class="tpl-chat-call-btn"
            id="btn-chat-voice-call"
            title="Gọi thoại xác minh"
            aria-label="Gọi thoại cho ${escapeHtml(scenario.username)}"
          >
            📞
          </button>
          <button
            type="button"
            class="tpl-chat-call-btn"
            id="btn-chat-video-call"
            title="Gọi video xác minh"
            aria-label="Gọi video cho ${escapeHtml(scenario.username)}"
          >
            📹
          </button>
        </div>
      </div>

      <!-- Luồng tin nhắn Chat (Thời gian gửi + Nội dung + Hoạt ảnh đang phản hồi) -->
      <div class="tpl-chat-stream" id="lab-chat-scroll-stream">
        ${turns
          .map(turn => {
            if (turn.type === 'incoming_batch') {
              return turn.messages
                .map(
                  msg => `
                <div class="tpl-chat-msg-row incoming">
                  <div class="tpl-chat-mini-avatar" aria-hidden="true">${escapeHtml(scenario.avatar || '👤')}</div>
                  <div class="tpl-chat-bubble-group">
                    <div class="tpl-chat-bubble incoming ${turn.isFollowUp ? 'step2-highlight' : ''}">
                      ${msg.contentHtml}
                      <div class="tpl-chat-msg-time">🕒 ${escapeHtml(msg.time)}</div>
                    </div>
                  </div>
                </div>
              `
                )
                .join('');
            }
            if (turn.type === 'outgoing_reply') {
              return `
                <div class="tpl-chat-msg-row outgoing">
                  <div class="tpl-chat-bubble outgoing">
                    <div>${escapeHtml(turn.text)}</div>
                    <div class="tpl-chat-msg-time outgoing-time">${escapeHtml(turn.time)} ✓✓</div>
                  </div>
                </div>
              `;
            }
            if (turn.type === 'typing_indicator') {
              return `
                <div class="tpl-chat-msg-row incoming" aria-live="polite">
                  <div class="tpl-chat-mini-avatar" aria-hidden="true">${escapeHtml(scenario.avatar || '👤')}</div>
                  <div class="tpl-chat-bubble incoming tpl-typing-bubble">
                    <span class="lab-typing-dots"><span></span><span></span><span></span></span>
                    <span class="tpl-typing-text">${escapeHtml(scenario.username)} đang phản hồi...</span>
                  </div>
                </div>
              `;
            }
            return '';
          })
          .join('')}
      </div>

      <!-- Lựa chọn câu trả lời NGAY TRONG KHUNG CHAT -->
      ${renderInChatChoicesHTML(currentNode, 'chat')}
    </div>
  `;
}

/**
 * 3. GIAO DIỆN CHUẨN HÓA: CALL (CUỘC GỌI THOẠI)
 * - Số điện thoại (scenario.phone)
 * - Nội dung thoại (currentNode.speechHtml)
 * - Lựa chọn câu trả lời bằng khung lựa chọn ở ngay dưới
 */
function renderCallTemplate(scenario, currentNode) {
  const mins = String(Math.floor(labState.callSeconds / 60)).padStart(2, '0');
  const secs = String(labState.callSeconds % 60).padStart(2, '0');
  const lastStep = labState.stepHistory[labState.stepHistory.length - 1];

  return `
    <div class="tpl-phone-shell tpl-call-shell">
      <!-- Status Bar -->
      <div class="tpl-status-bar">
        <span>10:42</span>
        <div class="tpl-status-icons">
          <span>4G</span>
          <span>📶</span>
          <span>🔋 82%</span>
        </div>
      </div>

      <!-- Màn hình cuộc gọi thoại -->
      <div class="tpl-call-body">
        <div class="tpl-call-badge">📞 CUỘC GỌI ĐANG KẾT NỐI</div>
        <div class="tpl-call-avatar-ring">
          <div class="tpl-call-avatar-icon" aria-hidden="true">📲</div>
        </div>

        <!-- Số điện thoại người gọi -->
        <div class="tpl-call-phone-label">Số điện thoại gọi đến</div>
        <div class="tpl-call-phone-number">${escapeHtml(scenario.phone)}</div>
        <div class="tpl-call-timer" id="lab-live-call-timer">${mins}:${secs}</div>

        <!-- Sóng âm thoại -->
        <div class="tpl-vc-waveform tpl-call-waveform" aria-label="Sóng âm cuộc gọi thoại">
          <span class="tpl-wave-bar"></span>
          <span class="tpl-wave-bar"></span>
          <span class="tpl-wave-bar"></span>
          <span class="tpl-wave-bar"></span>
          <span class="tpl-wave-bar"></span>
          <span class="tpl-wave-label">Đang phát âm thanh thoại trực tiếp</span>
        </div>

        <!-- Hộp Nội dung thoại -->
        <div class="tpl-call-speech-box">
          <div class="tpl-call-speech-header">
            <span>🔊 Nội dung thoại từ đầu dây bên kia:</span>
          </div>
          ${
            lastStep?.choiceText
              ? `<div class="tpl-vc-user-said"><strong>Bạn vừa trả lời:</strong> "${escapeHtml(lastStep.choiceText)}"</div>`
              : ''
          }
          <div class="tpl-call-speech-content">
            ${currentNode.speechHtml}
          </div>
        </div>
      </div>

      <!-- Cụm nút điều khiển cuộc gọi -->
      <div class="tpl-vc-controls" role="group" aria-label="Điều khiển cuộc gọi thoại">
        <button
          type="button"
          class="tpl-vc-ctrl-btn ${labState.videoMicMuted ? 'is-muted' : ''}"
          id="btn-vc-toggle-mic"
          aria-label="${labState.videoMicMuted ? 'Bật lại micro' : 'Tắt micro'}"
          aria-pressed="${labState.videoMicMuted}"
        >
          <span>${labState.videoMicMuted ? '🔇' : '🎙️'}</span>
          <span>${labState.videoMicMuted ? 'Đã tắt Mic' : 'Tắt Mic'}</span>
        </button>

        <button
          type="button"
          class="tpl-vc-ctrl-btn ${labState.callSpeakerOn ? 'is-active-speaker' : ''}"
          id="btn-call-toggle-speaker"
          aria-label="Bật hoặc tắt loa ngoài"
          aria-pressed="${labState.callSpeakerOn}"
        >
          <span>🔊</span>
          <span>${labState.callSpeakerOn ? 'Loa ngoài: Bật' : 'Loa ngoài: Tắt'}</span>
        </button>

        <button
          type="button"
          class="tpl-vc-ctrl-btn end-call"
          id="btn-vc-end-call"
          aria-label="Cúp máy kết thúc cuộc gọi"
        >
          <span>📴</span>
          <span>Cúp máy</span>
        </button>
      </div>
    </div>

    <!-- Khung lựa chọn câu trả lời Ở NGAY DƯỚI -->
    ${renderBelowScreenChoicesHTML(currentNode, 'Lựa chọn câu trả lời cuộc gọi:')}
  `;
}

/**
 * 4. GIAO DIỆN CHUẨN HÓA: CALL VIDEO
 * - Tên người dùng (scenario.username)
 * - Ảnh đại diện (scenario.avatar)
 * - Mô tả ngắn hình ảnh của camera đối phương (currentNode.cameraDesc || scenario.cameraDesc)
 * - Nội dung thoại (currentNode.speechHtml)
 * - Lựa chọn câu trả lời bằng khung lựa chọn ở ngay dưới
 */
function renderVideoCallTemplate(scenario, currentNode) {
  const mins = String(Math.floor(labState.callSeconds / 60)).padStart(2, '0');
  const secs = String(labState.callSeconds % 60).padStart(2, '0');
  const cameraDescHtml = currentNode.cameraDesc || scenario.cameraDesc || '';
  const lastStep = labState.stepHistory[labState.stepHistory.length - 1];

  return `
    <div class="tpl-phone-shell tpl-videocall">
      <!-- Top Call Info Bar: Tên người dùng & Ảnh đại diện -->
      <div class="tpl-vc-topbar">
        <div class="tpl-vc-caller">
          <div class="tpl-vc-mini-avatar" aria-hidden="true">${escapeHtml(scenario.avatar || '📹')}</div>
          <div>
            <div class="tpl-vc-caller-name">${escapeHtml(scenario.username)}</div>
            <div class="tpl-vc-caller-status">
              <span class="tpl-vc-live-dot"></span>
              <span>Call Video</span> •
              <span id="lab-live-call-timer">${mins}:${secs}</span>
            </div>
          </div>
        </div>
        <span class="tpl-vc-encrypted-tag">📹 Đang gọi Video</span>
      </div>

      <!-- Khung hình Camera đối phương: Ảnh đại diện + Mô tả ngắn hình ảnh camera đối phương -->
      <div class="tpl-vc-stage">
        <div class="tpl-vc-scanlines" aria-hidden="true"></div>

        <div class="tpl-vc-subject">
          <div class="tpl-vc-avatar-frame">
            <span class="tpl-vc-big-avatar" aria-hidden="true">${escapeHtml(scenario.avatar || '📹')}</span>
          </div>

          <div class="tpl-vc-camera-desc-box">
            <div class="tpl-vc-camera-desc-label">👁️ Hình ảnh Camera đối phương:</div>
            <div class="tpl-vc-camera-desc-text">
              ${cameraDescHtml}
            </div>
          </div>
        </div>

        <!-- Khung Camera của bạn (PiP) -->
        <div class="tpl-vc-pip ${labState.videoCamOff ? 'cam-off' : ''}">
          <span>${labState.videoCamOff ? '🚫 Đã tắt Cam' : '🙂 Camera của bạn'}</span>
        </div>
      </div>

      <!-- Hộp Nội dung thoại của đối phương -->
      <div class="tpl-vc-transcript">
        <div class="tpl-call-speech-header">
          <span>🔊 Nội dung thoại của ${escapeHtml(scenario.username)}:</span>
        </div>
        ${
          lastStep?.choiceText
            ? `<div class="tpl-vc-user-said"><strong>Bạn vừa nói:</strong> "${escapeHtml(lastStep.choiceText)}"</div>`
            : ''
        }
        <div class="tpl-vc-scammer-said">
          ${currentNode.speechHtml}
        </div>
      </div>

      <!-- Cụm nút điều khiển cuộc gọi Video -->
      <div class="tpl-vc-controls" role="group" aria-label="Điều khiển cuộc gọi video">
        <button
          type="button"
          class="tpl-vc-ctrl-btn ${labState.videoMicMuted ? 'is-muted' : ''}"
          id="btn-vc-toggle-mic"
          aria-label="${labState.videoMicMuted ? 'Bật lại micro' : 'Tắt micro'}"
          aria-pressed="${labState.videoMicMuted}"
        >
          <span>${labState.videoMicMuted ? '🔇' : '🎙️'}</span>
          <span>${labState.videoMicMuted ? 'Đã tắt Mic' : 'Tắt Mic'}</span>
        </button>

        <button
          type="button"
          class="tpl-vc-ctrl-btn ${labState.videoCamOff ? 'is-muted' : ''}"
          id="btn-vc-toggle-cam"
          aria-label="${labState.videoCamOff ? 'Bật lại camera' : 'Tắt camera để tránh bị quay lén khuôn mặt'}"
          aria-pressed="${labState.videoCamOff}"
        >
          <span>${labState.videoCamOff ? '🚫' : '📷'}</span>
          <span>${labState.videoCamOff ? 'Đã tắt Cam' : 'Tắt Cam'}</span>
        </button>

        <button
          type="button"
          class="tpl-vc-ctrl-btn end-call"
          id="btn-vc-end-call"
          aria-label="Kết thúc cuộc gọi đáng ngờ ngay lập tức"
        >
          <span>📴</span>
          <span>Kết thúc</span>
        </button>
      </div>
    </div>

    <!-- Khung lựa chọn câu trả lời Ở NGAY DƯỚI -->
    ${renderBelowScreenChoicesHTML(currentNode, 'Lựa chọn câu trả lời Call Video:')}
  `;
}

/**
 * 5. GIAO DIỆN CHUẨN HÓA: TRÌNH DUYỆT (BROWSER)
 * - Địa chỉ URL (browserPage.url)
 * - Tên trang web (browserPage.siteTitle)
 * - Hàm tải giao diện (browserPage.renderPage() — mỗi trang web định nghĩa một biến riêng)
 * - Khung lựa chọn hành động ở ngay dưới
 */
function renderBrowserTemplate(scenario, currentNode) {
  const webPage = currentNode.browserPage;
  const renderedHtml = typeof webPage.renderPage === 'function' ? webPage.renderPage() : '';

  return `
    <div class="tpl-browser-shell">
      <!-- Thanh Tab Trình duyệt: Tên trang web (siteTitle) -->
      <div class="tpl-browser-tabbar">
        <div class="tpl-window-dots" aria-hidden="true">
          <span class="dot red"></span>
          <span class="dot yellow"></span>
          <span class="dot green"></span>
        </div>
        <div class="tpl-browser-tab" title="${escapeHtml(webPage.siteTitle)}">
          <span class="tpl-browser-tab-icon">🌐</span>
          <span class="tpl-browser-tab-title">${escapeHtml(webPage.siteTitle)}</span>
        </div>
        <button
          type="button"
          class="tpl-browser-back-chat-btn"
          id="btn-browser-back-step"
          title="Quay lại màn hình tin nhắn trước đó"
        >
          ↩ Quay lại tin nhắn
        </button>
      </div>

      <!-- Thanh Địa chỉ URL (Address Bar) -->
      <div class="tpl-browser-urlbar">
        <span class="tpl-browser-nav-icons" aria-hidden="true">← → ↻</span>
        <div class="tpl-browser-address-box">
          <span class="tpl-browser-warn-lock" title="Cảnh báo tên miền không chính thống">⚠️ Không bảo mật</span>
          <code class="tpl-browser-url-text">${escapeHtml(webPage.url)}</code>
        </div>
      </div>

      <!-- Khung nội dung trang web được tải từ hàm renderPage() của biến trang web riêng -->
      <div class="tpl-browser-viewport">
        ${renderedHtml}
      </div>
    </div>

    <!-- Khung lựa chọn hành động Ở NGAY DƯỚI trình duyệt -->
    ${renderBelowScreenChoicesHTML(currentNode, 'Quyết định của bạn trên trang web này:')}
  `;
}

/**
 * Render Popup Tổng kết Kết cục Chuẩn hóa (#lab-outcome-modal)
 */
function renderOutcomeModalHTML(scenario) {
  const outcome = labState.activeOutcome;
  if (!outcome) {
    return `<div class="lab-outcome-backdrop" id="lab-outcome-modal" role="dialog" aria-modal="true" aria-hidden="true"></div>`;
  }

  const totalClues = scenario.clues.length;
  const foundCount = labState.discoveredClues.size;

  const badgeMeta = {
    safe: {
      label: '🛡️ KẾT CỤC AN TOÀN XUẤT SẮC',
      cls: 'outcome-type-safe',
    },
    risky: {
      label: '⚠️ KẾT CỤC RỦI RO / CẢNH BÁO',
      cls: 'outcome-type-risky',
    },
    trapped: {
      label: '🚨 KẾT CỤC SẬP BẪY / THIỆT HẠI',
      cls: 'outcome-type-trapped',
    },
  }[outcome.type] || { label: 'KẾT QUẢ TÌNH HUỐNG', cls: 'outcome-type-risky' };

  return `
    <div
      class="lab-outcome-backdrop active"
      id="lab-outcome-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lab-outcome-title"
      aria-hidden="false"
    >
      <div class="lab-outcome-dialog ${badgeMeta.cls}">
        <button
          type="button"
          class="lab-outcome-close"
          id="btn-close-lab-outcome"
          aria-label="Đóng cửa sổ tổng kết kết cục"
        >✕</button>

        <!-- PHẦN 1: TIÊU ĐỀ CHÍNH (title) + BADGE + THỐNG KÊ X/Y -->
        <div class="lab-outcome-header">
          <div class="lab-outcome-badges">
            <span class="lab-outcome-status-badge ${badgeMeta.cls}">
              ${badgeMeta.label}
            </span>
            <span class="lab-outcome-clue-stat">
              🚩 Điểm bất thường đã phát hiện: <strong>${foundCount} / ${totalClues}</strong>
            </span>
          </div>
          <h2 id="lab-outcome-title" class="lab-outcome-title">
            ${escapeHtml(outcome.title)}
          </h2>
        </div>

        <div class="lab-outcome-body">
          <!-- PHẦN 2: HẬU QUẢ (consequences) -->
          <section class="lab-outcome-section section-consequences" aria-label="Hậu quả">
            <h3 class="lab-outcome-sec-title">
              <span>📊</span>
              <span>1. Hậu quả thực tế (Consequences)</span>
            </h3>
            <p class="lab-outcome-sec-text">${escapeHtml(outcome.consequences)}</p>
          </section>

          <!-- PHẦN 3: VIỆC CẦN LÀM NGAY (actionRequired) -->
          <section class="lab-outcome-section section-actions" aria-label="Việc cần làm ngay">
            <h3 class="lab-outcome-sec-title">
              <span>⚡</span>
              <span>2. Việc cần làm ngay (Action Required)</span>
            </h3>
            <ol class="lab-outcome-list ordered">
              ${outcome.actionRequired.map(item => `<li>${escapeHtml(item)}</li>`).join('')}
            </ol>
          </section>

          <!-- PHẦN 4: CÁCH PHÒNG TRÁNH (preventionTips) -->
          <section class="lab-outcome-section section-prevention" aria-label="Cách phòng tránh">
            <h3 class="lab-outcome-sec-title">
              <span>🛡️</span>
              <span>3. Cách phòng tránh & Nguyên tắc "3 Không – 2 Phải – 1 Báo cáo"</span>
            </h3>
            <ul class="lab-outcome-list">
              ${outcome.preventionTips.map(tip => `<li>${escapeHtml(tip)}</li>`).join('')}
            </ul>
          </section>
        </div>

        <!-- CHÂN POPUP: 3 NÚT HÀNH ĐỘNG CHUẨN -->
        <div class="lab-outcome-footer">
          <button
            type="button"
            class="btn btn-secondary"
            id="btn-outcome-retry-branch"
            aria-label="Thử lại nhánh quyết định khác"
          >
            ${icon('undo', 16)}
            <span>Thử lại nhánh khác</span>
          </button>

          <button
            type="button"
            class="btn btn-secondary"
            id="btn-outcome-share"
            aria-label="Chia sẻ tình huống này cho cộng đồng"
          >
            ${icon('share', 16)}
            <span>Chia sẻ tình huống này</span>
          </button>

          <button
            type="button"
            class="btn btn-primary"
            id="btn-outcome-next"
            aria-label="Chuyển sang tình huống tiếp theo"
          >
            <span>Chuyển sang tình huống tiếp theo</span>
            ${icon('arrow-right', 16)}
          </button>
        </div>
      </div>
    </div>
  `;
}

export function closeLabOutcomeModal({ restoreFocus = true } = {}) {
  if (!labState.activeOutcome) return;
  labState.activeOutcome = null;
  document.body.style.overflow = '';
  const modal = document.getElementById('lab-outcome-modal');
  if (modal) {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = '';
  }
  if (restoreFocus) {
    const firstChoiceBtn = document.querySelector('[data-choice-index]');
    firstChoiceBtn?.focus();
  }
}

/**
 * Gắn sự kiện cho bộ lọc kép và danh sách thẻ tình huống
 */
function bindLabTopEvents(root) {
  root.querySelectorAll('[data-filter-channel]').forEach(btn => {
    btn.addEventListener('click', () => {
      labState.channelFilter = btn.dataset.filterChannel;
      ensureActiveScenarioMatchesFilter();
      renderLabPage();
    });
  });

  root.querySelectorAll('[data-filter-difficulty]').forEach(btn => {
    btn.addEventListener('click', () => {
      labState.difficultyFilter = btn.dataset.filterDifficulty;
      ensureActiveScenarioMatchesFilter();
      renderLabPage();
    });
  });

  root.querySelector('#btn-lab-reset-filters')?.addEventListener('click', () => {
    labState.channelFilter = 'all';
    labState.difficultyFilter = 'all';
    renderLabPage();
  });

  root.querySelectorAll('[data-share-scenario]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      shareLabScenario(btn.dataset.shareScenario);
    });
  });

  root.querySelectorAll('[data-scenario-card]').forEach(card => {
    card.addEventListener('click', () => {
      selectLabScenarioById(card.dataset.scenarioCard, { updateUrl: true, scrollWorkspace: true });
    });
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (e.target.closest('[data-share-scenario]')) return;
        e.preventDefault();
        selectLabScenarioById(card.dataset.scenarioCard, { updateUrl: true, scrollWorkspace: true });
      }
    });
  });
}

function ensureActiveScenarioMatchesFilter() {
  const filtered = getFilteredScenarios();
  if (filtered.length > 0 && !filtered.some(s => s.id === labState.activeScenarioId)) {
    labState.activeScenarioId = filtered[0].id;
    resetScenarioRuntime(filtered[0]);
    if (labState.onRouteParamChange) {
      labState.onRouteParamChange({ scenario: filtered[0].id });
    }
  }
}

/**
 * Gắn sự kiện tương tác trong Workspace
 */
function bindWorkspaceEvents(root, scenario) {
  const viewport = root.querySelector('#lab-device-viewport');

  // 1. Nâng cấp khả năng truy cập (A11y) và gắn sự kiện click/keydown cho mọi vùng [data-clue-id]
  if (viewport) {
    viewport.querySelectorAll('[data-clue-id]').forEach(el => {
      const clueId = el.dataset.clueId;
      const clueObj = scenario.clues.find(c => c.id === clueId);
      if (!clueObj) return;

      const isFound = labState.discoveredClues.has(clueId);
      el.classList.add('lab-clue-target');
      el.classList.toggle('is-discovered', isFound);
      el.setAttribute('tabindex', '0');
      el.setAttribute('role', 'button');
      el.setAttribute('aria-pressed', isFound ? 'true' : 'false');
      el.setAttribute(
        'aria-label',
        isFound
          ? `Điểm bất thường đã phát hiện: ${clueObj.label}`
          : 'Chi tiết nội dung — Nhấn Enter hoặc Click nếu bạn nghi ngờ đây là điểm bất thường'
      );

      const activateClue = e => {
        e.preventDefault();
        e.stopPropagation();
        handleClueDiscovery(scenario, clueObj);
      };

      el.addEventListener('click', activateClue);
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          activateClue(e);
        }
      });
    });
  }

  // Click vào mục dấu hiệu đã tìm thấy ở cột trái để mở lại giải thích
  root.querySelectorAll('[data-focus-clue]').forEach(item => {
    const openFound = () => {
      const clueObj = scenario.clues.find(c => c.id === item.dataset.focusClue);
      if (clueObj) {
        labState.activeCluePopover = clueObj;
        refreshWorkspaceOnly(scenario);
      }
    };
    item.addEventListener('click', openFound);
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openFound();
      }
    });
  });

  // Đóng Popover giải thích dấu hiệu
  root.querySelector('#btn-close-clue-popover')?.addEventListener('click', () => {
    labState.activeCluePopover = null;
    refreshWorkspaceOnly(scenario);
  });

  // Nút Gợi ý (Hint) làm nhấp nháy vùng chứa điểm bất thường chưa tìm ra
  root.querySelector('#btn-lab-hint')?.addEventListener('click', () => {
    if (!viewport) return;
    const undiscoveredEls = Array.from(viewport.querySelectorAll('[data-clue-id]')).filter(
      el => !labState.discoveredClues.has(el.dataset.clueId)
    );

    if (undiscoveredEls.length === 0) {
      showToast(
        'Bạn đã tìm ra hết các điểm bất thường hiển thị ở màn hình hiện tại! Hãy chọn câu trả lời tiếp theo để khám phá thêm.',
        'info'
      );
      return;
    }

    undiscoveredEls.forEach(el => {
      el.classList.remove('is-hinting');
      void el.offsetWidth;
      el.classList.add('is-hinting');
    });

    undiscoveredEls[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
    showToast('Gợi ý: Chú ý các vùng đang phát sáng nhấp nháy trên màn hình thiết bị!', 'info', {
      title: '💡 Đã bật gợi ý',
      duration: 3000,
    });
  });

  // 2. Sự kiện chọn câu trả lời (Trong khung chat đối với SMS/Chat, hoặc khung dưới đối với Call/Call Video/Browser)
  const currentNode = scenario.nodes[labState.currentNodeId] || scenario.nodes[scenario.initialNode];
  root.querySelectorAll('[data-choice-index]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (labState.isTransitioning) return;
      const idx = parseInt(btn.dataset.choiceIndex, 10);
      const choice = currentNode.choices[idx];
      if (!choice) return;
      handleRoleplayChoice(scenario, choice);
    });
  });

  // 3. Cụm nút điều khiển: Undo, Reset, Share, Sound, Browser Back
  root.querySelector('#btn-lab-undo')?.addEventListener('click', () => {
    handleUndoStep(scenario);
  });

  root.querySelector('#btn-browser-back-step')?.addEventListener('click', () => {
    handleUndoStep(scenario);
  });

  root.querySelector('#btn-lab-reset')?.addEventListener('click', () => {
    resetScenarioRuntime(scenario);
    refreshWorkspaceOnly(scenario);
    showToast('Đã đặt lại tình huống từ đầu.', 'info', { duration: 2200 });
  });

  root.querySelector('#btn-lab-share-sidebar')?.addEventListener('click', () => {
    shareLabScenario(scenario.id);
  });

  root.querySelector('#btn-lab-share-toolbar')?.addEventListener('click', () => {
    shareLabScenario(scenario.id);
  });

  root.querySelector('#btn-lab-sound')?.addEventListener('click', e => {
    const isMuted = sound.toggleMute();
    e.currentTarget.setAttribute('aria-pressed', (!isMuted).toString());
    e.currentTarget.innerHTML = isMuted ? '🔇 Tắt tiếng' : '🔊 Âm thanh';
  });

  // 4. Các nút gọi / call video trên thanh header của giao diện Chat
  root.querySelector('#btn-chat-voice-call')?.addEventListener('click', () => {
    showToast(
      `Đối tượng "${scenario.username}" từ chối cuộc gọi thoại và viện cớ "đang bận/sóng yếu" để ép bạn thao tác qua tin nhắn!`,
      'warning',
      { title: '📞 Phản xạ xác minh rất tốt!' }
    );
  });

  root.querySelector('#btn-chat-video-call')?.addEventListener('click', () => {
    showToast(
      `Đối tượng "${scenario.username}" lập tức tắt máy khi bạn gọi Video! Kẻ giả mạo luôn sợ lộ mặt thật qua cuộc gọi trực tiếp.`,
      'warning',
      { title: '📹 Phát hiện dấu hiệu né tránh!' }
    );
  });

  // 5. Các nút điều khiển trong giao diện Call & Call Video
  root.querySelector('#btn-vc-toggle-mic')?.addEventListener('click', () => {
    labState.videoMicMuted = !labState.videoMicMuted;
    refreshWorkspaceOnly(scenario);
  });

  root.querySelector('#btn-call-toggle-speaker')?.addEventListener('click', () => {
    labState.callSpeakerOn = !labState.callSpeakerOn;
    refreshWorkspaceOnly(scenario);
  });

  root.querySelector('#btn-vc-toggle-cam')?.addEventListener('click', () => {
    labState.videoCamOff = !labState.videoCamOff;
    if (labState.videoCamOff) {
      showToast('Tốt lắm! Tắt camera giúp ngăn kẻ gian quay lén khuôn mặt của bạn để làm dữ liệu sinh trắc học.', 'success');
    }
    refreshWorkspaceOnly(scenario);
  });

  root.querySelector('#btn-vc-end-call')?.addEventListener('click', () => {
    if (scenario.outcomes.ending_safe) {
      triggerOutcome(scenario, scenario.outcomes.ending_safe);
    }
  });

  // 6. Sự kiện trong Popup Tổng kết Kết cục (#lab-outcome-modal)
  bindOutcomeModalEvents(root, scenario);
}

function bindOutcomeModalEvents(root, scenario) {
  const modal = root.querySelector('#lab-outcome-modal');
  if (!modal || !labState.activeOutcome) return;

  root.querySelector('#btn-close-lab-outcome')?.addEventListener('click', () => {
    closeLabOutcomeModal();
  });

  modal.addEventListener('click', e => {
    if (e.target === modal) {
      closeLabOutcomeModal();
    }
  });

  root.querySelector('#btn-outcome-retry-branch')?.addEventListener('click', () => {
    closeLabOutcomeModal({ restoreFocus: true });
  });

  root.querySelector('#btn-outcome-share')?.addEventListener('click', () => {
    shareLabScenario(scenario.id);
  });

  root.querySelector('#btn-outcome-next')?.addEventListener('click', () => {
    closeLabOutcomeModal({ restoreFocus: false });
    const filtered = getFilteredScenarios();
    const list = filtered.length > 0 ? filtered : LAB_SCENARIOS;
    const currentIdx = list.findIndex(s => s.id === scenario.id);
    const nextScenario = list[(currentIdx + 1) % list.length];
    selectLabScenarioById(nextScenario.id, { updateUrl: true, scrollWorkspace: true });
  });
}

function handleClueDiscovery(scenario, clueObj) {
  const alreadyFound = labState.discoveredClues.has(clueObj.id);
  labState.discoveredClues.add(clueObj.id);
  labState.activeCluePopover = clueObj;

  if (!alreadyFound) {
    sound.playSuccessChime();
    if (labState.discoveredClues.size === scenario.clues.length) {
      trackCommunityEvent(COMMUNITY_EVENTS.LAB_SCENARIO_COMPLETED, {
        scenarioId: scenario.id,
        scenarioType: scenario.channel,
        reason: 'all_red_flags_found',
      });
    }
  }

  refreshWorkspaceOnly(scenario);
}

/**
 * Xử lý khi người dùng chọn một câu trả lời:
 * - Với giao diện Chat (và SMS khi chuyển sang tin nhắn kế tiếp): hiển thị hoạt ảnh đang phản hồi một khoảng thời gian ngắn sau đó hiển thị phản hồi tiếp theo.
 */
function handleRoleplayChoice(scenario, choice) {
  const currentNode = scenario.nodes[labState.currentNodeId] || scenario.nodes[scenario.initialNode];
  const isChatOrSmsMsgView = (scenario.channel === 'chat' || scenario.channel === 'sms') && !currentNode.browserPage;

  if (choice.nextNode && scenario.nodes[choice.nextNode]) {
    const nextNodeObj = scenario.nodes[choice.nextNode];
    const shouldAnimateTyping = isChatOrSmsMsgView && !nextNodeObj.browserPage;

    if (shouldAnimateTyping) {
      labState.pendingReplyText = choice.text;
      labState.isTransitioning = true;
      refreshWorkspaceOnly(scenario);
      scrollChatStreamToBottom();

      labState.transitionTimerId = setTimeout(() => {
        labState.stepHistory.push({
          nodeId: labState.currentNodeId,
          choiceText: choice.text,
          replyTime: 'Vừa xong',
        });
        labState.currentNodeId = choice.nextNode;
        labState.pendingReplyText = null;
        labState.isTransitioning = false;
        labState.transitionTimerId = null;
        refreshWorkspaceOnly(scenario);
        scrollChatStreamToBottom();
      }, 650);
      return;
    }

    // Chuyển trực tiếp sang giao diện Trình duyệt hoặc bước tiếp theo của Call / Call Video
    labState.stepHistory.push({
      nodeId: labState.currentNodeId,
      choiceText: choice.text,
      replyTime: 'Vừa xong',
    });
    labState.currentNodeId = choice.nextNode;
    labState.pendingReplyText = null;
    labState.isTransitioning = false;
    refreshWorkspaceOnly(scenario);
    return;
  }

  if (choice.outcomeId && scenario.outcomes[choice.outcomeId]) {
    const outcome = scenario.outcomes[choice.outcomeId];
    // Nếu đang trong giao diện Chat, hiển thị hoạt ảnh phản hồi ngắn trước khi bung kết cục nếu lựa chọn là trả lời tin nhắn
    if (scenario.channel === 'chat' && !currentNode.browserPage) {
      labState.pendingReplyText = choice.text;
      labState.isTransitioning = true;
      refreshWorkspaceOnly(scenario);
      scrollChatStreamToBottom();

      labState.transitionTimerId = setTimeout(() => {
        labState.pendingReplyText = null;
        labState.isTransitioning = false;
        labState.transitionTimerId = null;
        triggerOutcome(scenario, outcome);
      }, 480);
      return;
    }

    triggerOutcome(scenario, outcome);
  }
}

function scrollChatStreamToBottom() {
  const stream = document.getElementById('lab-chat-scroll-stream');
  if (stream) {
    stream.scrollTop = stream.scrollHeight;
  }
}

function triggerOutcome(scenario, outcome) {
  stopLabTimers();
  labState.activeOutcome = outcome;

  if (outcome.type === 'safe') {
    sound.playSuccessChime();
    labState.completedScenarios.add(scenario.id);
  } else {
    sound.playWarningBeep();
  }

  trackCommunityEvent(COMMUNITY_EVENTS.LAB_SCENARIO_COMPLETED, {
    scenarioId: scenario.id,
    scenarioType: scenario.channel,
    reason: `outcome_${outcome.type}`,
  });

  document.body.style.overflow = 'hidden';
  renderLabPage();
  setTimeout(() => {
    document.getElementById('btn-close-lab-outcome')?.focus();
  }, 50);
}

function handleUndoStep(scenario) {
  if (labState.isTransitioning) {
    if (labState.transitionTimerId) {
      clearTimeout(labState.transitionTimerId);
      labState.transitionTimerId = null;
    }
    labState.isTransitioning = false;
    labState.pendingReplyText = null;
  }
  if (labState.activeOutcome) {
    closeLabOutcomeModal();
    startLabCallTimerIfNeeded(scenario);
    return;
  }
  if (labState.stepHistory.length > 0) {
    const prev = labState.stepHistory.pop();
    labState.currentNodeId = prev.nodeId;
    refreshWorkspaceOnly(scenario);
  }
}

function refreshWorkspaceOnly(scenario) {
  const root = document.getElementById('page-lab');
  const ws = document.getElementById('lab-workspace');
  if (!root || !ws) {
    renderLabPage();
    return;
  }
  ws.innerHTML = renderWorkspaceInnerHTML(scenario);
  bindWorkspaceEvents(root, scenario);
}
