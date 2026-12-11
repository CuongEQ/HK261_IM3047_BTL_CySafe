/**
 * CySafe Vietnam - Main Application
 * Single Page Application with hash-based routing & deep linking
 */

import './css/style.css';
import './css/lab.css';
import { inject, pageview } from '@vercel/analytics';
import { scanURL } from './js/scanner.js';
import { analyzePassword } from './js/password.js';
import { sound } from './js/audio.js';
import { initCyberMatrix } from './js/cyberMatrix.js';
import { showToast } from './js/toast.js';
import { icon } from './js/icons.js';
import { trackCommunityEvent, COMMUNITY_EVENTS, getCommunityCounters } from './js/analytics.js';
import { downloadPledgeCertificate, downloadQuizCertificate } from './js/certificate.js';
import {
  FACEBOOK_URL,
  TIKTOK_URL,
  SITE_URL,
  CAMPAIGN_HASHTAG,
  SHARE_CTA_MESSAGE,
} from './js/config.js';
import { renderSurveyPage, renderSurveyResultsPage } from './js/survey.js';
import campaignsData from './data/campaigns.json';
import scamTypesData from './data/scamTypes.json';
import questionsData from './data/questions.json';
import { initLabModule, selectLabScenarioById, cleanupLabPage, closeLabOutcomeModal } from './js/lab.js';

// Khởi tạo hệ thống thống kê lượt sử dụng Vercel Analytics
inject();

// =============================================
// APP STATE
// =============================================
const state = {
  currentPage: 'home',
  routeInitialized: false,
  mobileMenuOpen: false,
  cyberMatrixController: null,
  // Handbook
  activeFilter: 'all',
  scamSearchQuery: '',
  // Quiz
  quizStarted: false,
  quizCurrentQ: 0,
  quizAnswers: [],
  quizFinished: false,
  // Simulation & Branching Tree
  simCategory: 'all',
  simCurrentIndex: 0,
  simFoundFlags: new Set(),
  simCallState: 'incoming', // 'incoming' | 'active' | 'ended'
  simCallTimer: null,
  simCallSeconds: 0,
  simCallStep: 0,
  simUserChoices: {},
  simChatMessages: null,
  simChatChoice: null,
  simNodeId: null,
  simNodeHistory: [],
  simExploredOutcomes: {},
  simShowDecisionTree: false,
  simVideoMicMuted: false,
  simVideoCamOff: false,
  simPhishBrowserOpen: false,
  simPhishConsequenceActive: false,
  simPhishFormValues: {},
  simOutcomePopupVisible: true,
};

// =============================================
// SHARED HELPERS: Share / Clipboard / Social links
// =============================================
const ELDER_MODE_KEY = 'cysafe:elder-mode';
const CITIZEN_NAME_KEY = 'cysafe:citizen-name';

function escapeAttr(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Sao chép văn bản, có phương án dự phòng cho trình duyệt cũ / không phải HTTPS */
async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch { /* chuyển sang phương án dự phòng */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

/**
 * Chia sẻ nội dung: ưu tiên Web Share API (điện thoại), nếu không có thì
 * sao chép liên kết + nội dung và hiển thị Toast kêu gọi hành động.
 */
async function shareContent({ title, text, url = SITE_URL, kind = 'generic' }) {
  const fullText = `${text}\n${url}\n${CAMPAIGN_HASHTAG}`;
  if (navigator.share) {
    try {
      await navigator.share({ title, text: `${text}\n${CAMPAIGN_HASHTAG}`, url });
      showToast('Cảm ơn bạn đã chia sẻ! Mỗi lượt lan toả giúp thêm một gia đình tránh được lừa đảo.', 'success');
      trackCommunityEvent(COMMUNITY_EVENTS.CONTENT_SHARED, { kind, method: 'web_share' });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return; // người dùng tự huỷ
    }
  }
  const ok = await copyText(fullText);
  trackCommunityEvent(COMMUNITY_EVENTS.CONTENT_SHARED, { kind, method: ok ? 'clipboard' : 'fallback' });
  showToast(SHARE_CTA_MESSAGE, 'success', { title: 'Đã sao chép' });
}

/** Cụm nút liên kết kênh truyền thông chính thức */
function renderSocialLinks(variant = 'default') {
  return `
    <div class="social-links social-links--${variant}" role="group" aria-label="Kênh truyền thông chính thức của CySafe">
      <a class="social-link social-link--facebook" href="${FACEBOOK_URL}" target="_blank" rel="noopener noreferrer" data-social="facebook" aria-label="Fanpage Facebook CySafe Vietnam (mở tab mới)">
        ${icon('facebook', 22)}<span>Facebook</span>
      </a>
      <a class="social-link social-link--tiktok" href="${TIKTOK_URL}" target="_blank" rel="noopener noreferrer" data-social="tiktok" aria-label="Kênh TikTok CySafe Vietnam (mở tab mới)">
        ${icon('tiktok', 22)}<span>TikTok</span>
      </a>
    </div>
  `;
}

function bindSocialLinks(root = document) {
  root.querySelectorAll('[data-social]').forEach(a => {
    if (a.dataset.boundSocial) return;
    a.dataset.boundSocial = '1';
    a.addEventListener('click', () => {
      trackCommunityEvent(COMMUNITY_EVENTS.SOCIAL_LINK_CLICKED, { network: a.dataset.social });
    });
  });
}

// =============================================
// ELDER-FRIENDLY MODE (Chế độ chữ lớn / Dễ đọc)
// =============================================
function isElderMode() {
  return document.body.classList.contains('elder-friendly-mode');
}

function setElderMode(on, { announce = true } = {}) {
  document.body.classList.toggle('elder-friendly-mode', on);
  try { localStorage.setItem(ELDER_MODE_KEY, on ? '1' : '0'); } catch { /* bỏ qua */ }
  document.querySelectorAll('[data-elder-toggle]').forEach(btn => {
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    const label = btn.querySelector('.elder-toggle-state');
    if (label) label.textContent = on ? 'Đang bật' : 'Đang tắt';
  });
  if (announce) {
    showToast(on ? 'Đã bật Chế độ chữ lớn. Chữ to và rõ hơn để dễ đọc.' : 'Đã trở về cỡ chữ tiêu chuẩn.', 'info', { duration: 3500 });
    trackCommunityEvent(COMMUNITY_EVENTS.ELDER_MODE_TOGGLED, { enabled: on });
  }
}

function renderElderToggle(variant = 'header') {
  const on = isElderMode();
  return `
    <button type="button" class="elder-toggle elder-toggle--${variant}" data-elder-toggle aria-pressed="${on}" aria-label="Chế độ chữ lớn / Dễ đọc">
      ${icon('text-size', 22)}
      <span class="elder-toggle-text">Chữ lớn</span>
      ${variant === 'toolbar' ? `<span class="elder-toggle-state">${on ? 'Đang bật' : 'Đang tắt'}</span>` : ''}
    </button>
  `;
}

function bindElderToggles(root = document) {
  root.querySelectorAll('[data-elder-toggle]').forEach(btn => {
    if (btn.dataset.boundElder) return;
    btn.dataset.boundElder = '1';
    btn.addEventListener('click', () => setElderMode(!isElderMode()));
  });
}

// =============================================
// ROUTER (Hash Routing + Deep Linking)
//   #/home  #/campaigns  #/handbook?category=elderly&scam=3
//   #/tools?tab=password  #/lab?scenario=call-bank-otp  #/quiz
// =============================================
const ROUTES = ['home', 'campaigns', 'handbook', 'tools', 'lab', 'quiz', 'survey', 'survey-results'];
const HANDBOOK_GROUP_IDS = ['all', 'family', 'youth', 'worker', 'elderly'];

function resetSimulationState() {
  state.simCallState = 'incoming';
  state.simCallSeconds = 0;
  state.simCallStep = 0;
  state.simNodeId = null;
  state.simNodeHistory = [];
  state.simUserChoices = {};
  state.simFoundFlags = new Set();
  state.simChatChoice = null;
  state.simShowDecisionTree = false;
  state.simPhishBrowserOpen = false;
  state.simPhishConsequenceActive = false;
  state.simPhishFormValues = {};
  state.simOutcomePopupVisible = true;
}

function parseHash(hash = window.location.hash) {
  const raw = (hash || '').replace(/^#\/?/, '');
  const [path, query = ''] = raw.split('?');
  const page = ROUTES.includes(path) ? path : 'home';
  const params = Object.fromEntries(new URLSearchParams(query));
  return { page, params };
}

function buildHash(page, params = {}) {
  const qs = new URLSearchParams(
    Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== '' && v !== 'all')
  ).toString();
  return `#/${page}${qs ? `?${qs}` : ''}`;
}

/** Cập nhật query trên URL mà không kích hoạt render lại (dùng cho thao tác trong trang) */
function updateRouteParams(params) {
  const { page, params: current } = parseHash();
  const merged = { ...current, ...params };
  const next = buildHash(page, merged);
  if (next !== window.location.hash) history.replaceState(null, '', next);
}

/** Điều hướng chủ động: đổi hash -> sự kiện hashchange -> renderRoute() */
function navigateTo(page, params = {}) {
  const next = buildHash(ROUTES.includes(page) ? page : 'home', params);
  if (next === window.location.hash) {
    renderRoute({ forceTop: true });
  } else {
    window.location.hash = next;
  }
}

function renderRoute({ forceTop = false } = {}) {
  const { page, params } = parseHash();
  const pageChanged = page !== state.currentPage || !state.routeInitialized;
  state.routeInitialized = true;

  // Chuẩn hoá URL khi người dùng vào trang gốc không có hash
  if (!window.location.hash || window.location.hash === '#' || window.location.hash === '#/') {
    history.replaceState(null, '', buildHash(page, params));
  }

  if (!pageChanged) {
    // Cùng trang, chỉ đổi tham số (Back/Forward hoặc mở link chia sẻ)
    applyRouteParams(page, params);
    if (forceTop) window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  showPage(page, params);
}

/** Áp dụng tham số deep link khi đang ở cùng một trang */
function applyRouteParams(page, params) {
  if (page === 'handbook') {
    const nextFilter = HANDBOOK_GROUP_IDS.includes(params.category) ? params.category : 'all';
    if (nextFilter !== state.activeFilter) {
      state.activeFilter = nextFilter;
      renderHandbook();
    }
    if (params.scam) {
      const scam = scamTypesData.find(s => String(s.id) === String(params.scam));
      if (scam) showScamModal(scam, { updateUrl: false });
    } else {
      closeScamModal({ updateUrl: false });
    }
  } else if (page === 'tools') {
    selectTool(params.tab === 'password' ? 'password' : 'scanner', { updateUrl: false });
  } else if (page === 'lab' && params.scenario) {
    selectLabScenarioById(params.scenario, { updateUrl: false });
  }
}

function showPage(page, params = {}) {
  state.currentPage = page;
  state.mobileMenuOpen = false;

  // Ghi nhận lượt xem trang (pageview) trên Vercel Analytics khi chuyển tab
  pageview({ route: `/${page === 'home' ? '' : page}` });

  document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(`page-${page}`);
  if (target) target.classList.add('active');

  // Update nav
  document.querySelectorAll('.nav-link').forEach(l => {
    const isActive = l.dataset.page === page;
    l.classList.toggle('active', isActive);
    if (isActive) l.setAttribute('aria-current', 'page');
    else l.removeAttribute('aria-current');
  });

  // Close mobile menu
  document.querySelector('.nav')?.classList.remove('mobile-open');
  document.getElementById('mobile-toggle')?.setAttribute('aria-expanded', 'false');

  // Close any lingering overlays from previous page
  document.getElementById('decision-map-modal')?.remove();
  document.body.style.overflow = '';

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Cleanup cyber matrix canvas if leaving home
  if (page !== 'home' && state.cyberMatrixController) {
    state.cyberMatrixController.destroy();
    state.cyberMatrixController = null;
  }

  // Stop any active phone ring or call timers
  if (page !== 'lab') {
    cleanupLabPage();
  }

  // Initialize page content (with deep-link params)
  if (page === 'home') renderHome();
  if (page === 'campaigns') renderCampaigns();
  if (page === 'handbook') {
    state.activeFilter = HANDBOOK_GROUP_IDS.includes(params.category) ? params.category : 'all';
    renderHandbook();
    if (params.scam) {
      const scam = scamTypesData.find(s => String(s.id) === String(params.scam));
      if (scam) showScamModal(scam, { updateUrl: false });
    }
  }
  if (page === 'tools') initToolsPage(params.tab === 'password' ? 'password' : 'scanner');
  if (page === 'lab') {
    initLabModule({
      scenarioId: params.scenario || null,
      onRouteParamChange: updateRouteParams,
    });
  }
  if (page === 'quiz') initQuizPage();
  if (page === 'survey') renderSurveyPage({ onNavigate: navigateTo });
  if (page === 'survey-results') renderSurveyResultsPage({ onNavigate: navigateTo });

  // Move focus to main region for screen readers (without scrolling jump)
  document.getElementById('main-content')?.focus({ preventScroll: true });
}

// =============================================
// RENDER: HOME PAGE
// =============================================
function renderCommunityCounterStrip() {
  const c = getCommunityCounters();
  const visits = 3000;
  const pledges = 300 + (c[COMMUNITY_EVENTS.PLEDGE_SIGNED] || 0);
  const labs = 200 + (c[COMMUNITY_EVENTS.LAB_SCENARIO_COMPLETED] || 0);
  const quizzes = 300 + (c[COMMUNITY_EVENTS.QUIZ_COMPLETED] || 0);

  return `
    <div class="community-counter-bar" id="community-counter-bar" aria-label="Bộ đếm tương tác cộng đồng">
      <div class="community-counter-head">
        <span class="badge badge-cyan">${icon('users', 16)} SỨC MẠNH CỘNG ĐỒNG</span>
        <span class="community-my-count">Những con số biết nói về hành trình lan tỏa nhận thức an toàn số</span>
      </div>
      <div class="community-counter-grid">
        <div class="community-counter-item">
          <span class="community-counter-num" data-counter-key="visits">${visits.toLocaleString('vi-VN')}+</span>
          <span class="community-counter-label">Lượt truy cập dự án</span>
        </div>
        <div class="community-counter-item">
          <span class="community-counter-num" data-counter-key="pledges">${pledges.toLocaleString('vi-VN')}+</span>
          <span class="community-counter-label">Cam kết công dân số</span>
        </div>
        <div class="community-counter-item">
          <span class="community-counter-num" data-counter-key="labs">${labs.toLocaleString('vi-VN')}+</span>
          <span class="community-counter-label">Tình huống Lab đã rèn luyện</span>
        </div>
        <div class="community-counter-item">
          <span class="community-counter-num" data-counter-key="quizzes">${quizzes.toLocaleString('vi-VN')}+</span>
          <span class="community-counter-label">Bài kiểm tra CSI đã hoàn thành</span>
        </div>
      </div>
    </div>
  `;
}

function renderHome() {
  const el = document.getElementById('page-home');

  // Clean up any existing cyber matrix canvas
  if (state.cyberMatrixController) {
    state.cyberMatrixController.destroy();
    state.cyberMatrixController = null;
  }

  const savedCitizenName = (() => {
    try { return localStorage.getItem(CITIZEN_NAME_KEY) || ''; } catch { return ''; }
  })();

  el.innerHTML = `
    <!-- Hero Section with Canvas & Interactive 3D Cyber Shield -->
    <section class="hero">
      <canvas id="hero-canvas" aria-hidden="true"></canvas>

      <div class="container">
        <div class="hero-grid">
          <!-- Left Column: Title, Subtitle, Actions, Stats -->
          <div class="hero-left">
            <h1>Xây dựng <span class="text-gradient">Lá chắn số</span> vì một Việt Nam an toàn</h1>
            
            <p class="hero-desc">
              Mỗi công dân là một chiến sĩ trên mặt trận số. Chủ động nhận diện các thủ đoạn lừa đảo trực tuyến, bảo vệ cha mẹ, ông bà và gia đình bằng những nguyên tắc rõ ràng, dễ nhớ mỗi ngày.
            </p>

            <!-- National Cyber Defense Statistics Dashboard -->
            <div class="hero-stats-panel">
              <div class="hero-stats-head">
                <div class="hero-stats-badge">
                  <span class="pulse-live-indicator"></span>
                  SỐ LIỆU CẢNH BÁO KHÔNG GIAN MẠNG
                </div>
                <h3 class="hero-stats-title">Trung bình mỗi ngày tại Việt Nam</h3>
              </div>

              <!-- Live Metrics with Animated Number Counters -->
              <div class="hero-stats-grid">
                <div class="hero-stat-card">
                  <div class="stat-icon-wrap" aria-hidden="true">${icon('newspaper', 22)}</div>
                  <div class="stat-number-box">
                    <div class="stat-number counter-anim" data-target="3420" data-suffix="+">0</div>
                    <div class="stat-label">Tin giả được phát hiện</div>
                  </div>
                </div>

                <div class="hero-stat-card">
                  <div class="stat-icon-wrap" aria-hidden="true">${icon('ban', 22)}</div>
                  <div class="stat-number-box">
                    <div class="stat-number counter-anim" data-target="8650" data-suffix="+">0</div>
                    <div class="stat-label">Trang web độc hại bị chặn</div>
                  </div>
                </div>

                <div class="hero-stat-card">
                  <div class="stat-icon-wrap" aria-hidden="true">${icon('phone', 22)}</div>
                  <div class="stat-number-box">
                    <div class="stat-number counter-anim" data-target="145000" data-suffix="+">0</div>
                    <div class="stat-label">Cuộc gọi lừa đảo đã xác định</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Column: Interactive 3D Shield with Center Star -->
          <div class="hero-right">
            <div class="hero-shield-3d-scene" id="hero-shield-3d" title="Rê chuột hoặc chạm vào các nhãn trên Lá chắn số để xem chi tiết">
              <!-- Hologram Cyber Rings -->
              <div class="shield-ambient-glow"></div>
              <div class="shield-energy-ring-1"></div>
              <div class="shield-energy-ring-2"></div>
              <div class="shield-radar-sweep-line"></div>

              <!-- 3D Tilting Shield Card -->
              <div class="shield-3d-card" id="shield-card-inner">
                <!-- SVG 3D Shield Mesh -->
                <svg class="shield-svg" viewBox="0 0 340 400" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Biểu tượng Lá chắn số Việt Nam">
                  <defs>
                    <linearGradient id="shieldPlateGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stop-color="#A83B1B"/>
                      <stop offset="52%" stop-color="#872B10"/>
                      <stop offset="100%" stop-color="#631C08"/>
                    </linearGradient>
                    <linearGradient id="shieldRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stop-color="#F5D08A"/>
                      <stop offset="50%" stop-color="#E09B45"/>
                      <stop offset="100%" stop-color="#B85D24"/>
                    </linearGradient>
                    <linearGradient id="shieldInnerPlateGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stop-color="#963114" stop-opacity="0.98"/>
                      <stop offset="100%" stop-color="#5E1A07" stop-opacity="0.99"/>
                    </linearGradient>
                    <linearGradient id="vietnamStarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stop-color="#FFF3B0"/>
                      <stop offset="40%" stop-color="#F6C445"/>
                      <stop offset="80%" stop-color="#D99116"/>
                      <stop offset="100%" stop-color="#B4690E"/>
                    </linearGradient>
                    <filter id="starGlowFilter" x="-40%" y="-40%" width="180%" height="180%">
                      <feGaussianBlur stdDeviation="5" result="blur"/>
                      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
                    </filter>
                    <filter id="rimGlowFilter" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="5" result="blur"/>
                      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
                    </filter>
                  </defs>

                  <!-- Outer Shield Plate -->
                  <path class="shield-outer-path" 
                        d="M170 14 L310 60 C310 240 245 338 170 390 C95 338 30 240 30 60 L170 14 Z" 
                        fill="url(#shieldPlateGrad)" 
                        stroke="url(#shieldRimGrad)" 
                        stroke-width="5" 
                        filter="url(#rimGlowFilter)" />

                  <!-- Inner Inset Plate -->
                  <path class="shield-inner-path" 
                        d="M170 32 L290 72 C290 226 235 314 170 362 C105 314 50 226 50 72 L170 32 Z" 
                        fill="url(#shieldInnerPlateGrad)" 
                        stroke="#F3D19E" 
                        stroke-opacity="0.45" 
                        stroke-width="1.8" />

                  <!-- Subtle heritage geometric lines -->
                  <g class="shield-circuit-lines" stroke="#F3D19E" stroke-opacity="0.28" stroke-width="1.2">
                    <circle cx="170" cy="188" r="95" stroke-dasharray="5 5" fill="none" />
                    <circle cx="170" cy="188" r="120" stroke-dasharray="8 6" stroke-opacity="0.22" fill="none" />
                    <line x1="60" y1="188" x2="280" y2="188" stroke-opacity="0.2" stroke-dasharray="4 4" />
                    <line x1="170" y1="46" x2="170" y2="350" stroke-opacity="0.2" stroke-dasharray="4 4" />
                    <circle cx="95" cy="115" r="3" fill="#F6C445" />
                    <circle cx="245" cy="115" r="3" fill="#F6C445" />
                    <circle cx="115" cy="290" r="3" fill="#F6C445" />
                    <circle cx="225" cy="290" r="3" fill="#F6C445" />
                    <polyline points="75,140 105,140 120,160" fill="none" stroke-width="1.5" />
                    <polyline points="265,140 235,140 220,160" fill="none" stroke-width="1.5" />
                    <polyline points="105,270 135,298 170,298" fill="none" stroke-width="1.5" />
                    <polyline points="235,270 205,298 170,298" fill="none" stroke-width="1.5" />
                  </g>
                </svg>

                <!-- Center 3D Golden Star -->
                <button type="button" class="shield-star-3d" id="hero-shield-star" title="Bấm vào ngôi sao để chuyển xuống Ký Cam Kết Số" aria-label="Chuyển xuống phần Ký cam kết Công dân số">
                  <div class="star-aurora"></div>
                  <svg class="star-3d-svg" viewBox="0 0 120 120" aria-hidden="true">
                    <polygon points="60,8 75,44 114,44 82,67 95,104 60,80 25,104 38,67 6,44 45,44"
                             fill="url(#vietnamStarGrad)"
                             stroke="#FEF08A"
                             stroke-width="2.5"
                             filter="url(#starGlowFilter)" />
                  </svg>
                  <div class="star-specular-dot"></div>
                </button>

                <!-- 3D Shield Emblem Text Tag -->
                <button type="button" class="shield-emblem-badge" data-target-pillar="section-pillars" title="Bấm để chuyển xuống Ba Trụ Cột Phòng Tuyến Số" aria-label="Xem 3 trụ cột phòng tuyến số">
                  <div class="emblem-title">BA TRỤ CỘT</div>
                  <div class="emblem-sub">MỘT MỤC TIÊU</div>
                </button>

                <!-- 3D Floating Security Status Chips -->
                <button type="button" class="shield-floating-chip chip-top-left" data-target-pillar="pillar-1" title="Bấm để xem Trụ Cột 1: Tỉnh Táo Nhận Diện">
                  <span class="chip-pulse-dot pulse-cyan"></span> Tỉnh táo nhận diện
                </button>
                <button type="button" class="shield-floating-chip chip-top-right" data-target-pillar="pillar-2" title="Bấm để xem Trụ Cột 2: Chủ Động Phòng Vệ">
                  <span class="chip-pulse-dot pulse-amber"></span> Chủ động phòng vệ
                </button>
                <button type="button" class="shield-floating-chip chip-bottom" data-target-pillar="pillar-3" title="Bấm để xem Trụ Cột 3: Tố Giác và Lan Toả">
                  <span class="chip-pulse-dot pulse-green"></span> Tố giác và lan toả
                </button>
              </div>
            </div>
          </div>
        </div>

        ${renderCommunityCounterStrip()}
      </div>
    </section>

    <!-- SECTION: 3 Trụ Cột Phòng Tuyến Số (Three Pillars of Defense) -->
    <section class="section section-tinted" id="section-pillars">
      <div class="container">
        <div class="section-header">
          <div class="badge badge-cyan" style="margin-bottom:var(--space-sm)">MẶT TRẬN AN NINH MẠNG</div>
          <h2>3 Trụ Cột <span class="text-gradient">Phòng Tuyến Số Toàn Dân</span></h2>
          <p>Mỗi người dân nắm vững 3 nguyên lý cốt lõi để bảo vệ tài sản, thông tin cá nhân và bình yên cho gia đình</p>
        </div>

        <div class="pillar-grid">
          <!-- Pillar 1 -->
          <div class="pillar-card" id="pillar-1">
            <div class="pillar-header">
              <div class="pillar-icon-glow" aria-hidden="true">${icon('eye', 26)}</div>
              <div>
                <div class="pillar-tag">Trụ Cột 01</div>
                <h3>Tỉnh Táo Nhận Diện</h3>
              </div>
            </div>
            <p class="pillar-desc">
              Không hoảng sợ trước mọi lời đe dọa, không tham lam trước những phần thưởng ảo và lời mời việc nhẹ lương cao phi thực tế.
            </p>
            <ul class="pillar-checklist">
              <li><span class="pillar-check-icon">✓</span> Cơ quan Công an, Tòa án KHÔNG làm việc qua điện thoại</li>
              <li><span class="pillar-check-icon">✓</span> Ngân hàng KHÔNG BAO GIỜ yêu cầu cung cấp OTP hay mật khẩu</li>
              <li><span class="pillar-check-icon">✓</span> Cảnh giác với video call ngắn, giật lag của người thân mượn tiền</li>
            </ul>
          </div>

          <!-- Pillar 2 -->
          <div class="pillar-card" id="pillar-2">
            <div class="pillar-header">
              <div class="pillar-icon-glow" aria-hidden="true">${icon('lock', 26)}</div>
              <div>
                <div class="pillar-tag">Trụ Cột 02</div>
                <h3>Chủ Động Phòng Vệ</h3>
              </div>
            </div>
            <p class="pillar-desc">
              Thiết lập hàng rào kỹ thuật vững chắc trên các thiết bị thông minh và tài khoản giao dịch ngân hàng của bạn.
            </p>
            <ul class="pillar-checklist">
              <li><span class="pillar-check-icon">✓</span> Bật xác thực 2 lớp (2FA / Sinh trắc học) cho mọi tài khoản</li>
              <li><span class="pillar-check-icon">✓</span> Tuyệt đối không cài đặt các ứng dụng trôi nổi ngoài Google Play/App Store</li>
              <li><span class="pillar-check-icon">✓</span> Luôn kiểm tra tính xác thực của liên kết trước khi bấm vào</li>
            </ul>
          </div>

          <!-- Pillar 3 -->
          <div class="pillar-card" id="pillar-3">
            <div class="pillar-header">
              <div class="pillar-icon-glow" aria-hidden="true">${icon('megaphone', 26)}</div>
              <div>
                <div class="pillar-tag">Trụ Cột 03</div>
                <h3>Tố Giác và Lan Toả</h3>
              </div>
            </div>
            <p class="pillar-desc">
              Mỗi thông tin phản ánh là một đòn giáng mạnh vào tội phạm số, giúp bảo vệ hàng triệu đồng bào khỏi cạm bẫy lừa đảo.
            </p>
            <ul class="pillar-checklist">
              <li><span class="pillar-check-icon">✓</span> Chủ động tố giác cơ quan công an các hành vi vi phạm, tội phạm mạng</li>
              <li><span class="pillar-check-icon">✓</span> Lên án mạnh mẽ các hành vi lừa đảo không gian mạng</li>
              <li><span class="pillar-check-icon">✓</span> Lan tỏa kiến thức an toàn số cho người thân, đặc biệt là người cao tuổi và trẻ em</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION: Quy Tắc Vàng 3 Không – 2 Phải – 1 Báo Cáo -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <h2>Thông điệp vàng <span class="text-gradient">3 Không – 2 Phải – 1 Báo cáo</span></h2>
          <p>Khuyến nghị chính thức từ Cục An toàn Thông tin dành cho mọi người dân Việt Nam</p>
        </div>
        <div class="rule-grid">
          <div class="rule-card dont">
            <div class="rule-card-header">
              <div class="rule-icon" aria-hidden="true">${icon('ban', 22)}</div>
              <div class="rule-card-tag">KHÔNG 01</div>
            </div>
            <h3>KHÔNG cung cấp thông tin cá nhân & OTP</h3>
            <p>Tuyệt đối không đọc CCCD, mật khẩu ngân hàng, mã xác thực OTP cho bất kỳ ai qua điện thoại hoặc tin nhắn.</p>
          </div>
          <div class="rule-card dont">
            <div class="rule-card-header">
              <div class="rule-icon" aria-hidden="true">${icon('ban', 22)}</div>
              <div class="rule-card-tag">KHÔNG 02</div>
            </div>
            <h3>KHÔNG bấm link lạ / tải app APK trôi nổi</h3>
            <p>Không bấm vào đường link trong SMS/Email không rõ nguồn gốc. Chỉ cài đặt ứng dụng từ App Store và Google Play.</p>
          </div>
          <div class="rule-card dont">
            <div class="rule-card-header">
              <div class="rule-icon" aria-hidden="true">${icon('ban', 22)}</div>
              <div class="rule-card-tag">KHÔNG 03</div>
            </div>
            <h3>KHÔNG chuyển tiền theo yêu cầu đe dọa</h3>
            <p>Cơ quan bảo vệ pháp luật không có "Tài khoản an toàn" và không bao giờ yêu cầu chuyển tiền giám định qua điện thoại.</p>
          </div>
          <div class="rule-card do">
            <div class="rule-card-header">
              <div class="rule-icon" aria-hidden="true">${icon('check-circle', 22)}</div>
              <div class="rule-card-tag">PHẢI 01</div>
            </div>
            <h3>PHẢI xác minh danh tính qua kênh chính thức</h3>
            <p>Khi nhận thông báo khẩn cấp hoặc đe dọa, cúp máy ngay và gọi tới số tổng đài chính thức của đơn vị đó để đối chiếu.</p>
          </div>
          <div class="rule-card do">
            <div class="rule-card-header">
              <div class="rule-icon" aria-hidden="true">${icon('check-circle', 22)}</div>
              <div class="rule-card-tag">PHẢI 02</div>
            </div>
            <h3>PHẢI kích hoạt bảo mật 2 lớp (2FA)</h3>
            <p>Bật xác thực 2 yếu tố và liên kết sinh trắc học cho toàn bộ tài khoản ngân hàng, Zalo, Facebook, Email cá nhân.</p>
          </div>
          <div class="rule-card report">
            <div class="rule-card-header">
              <div class="rule-icon" aria-hidden="true">${icon('phone', 22)}</div>
              <div class="rule-card-tag">BÁO CÁO</div>
            </div>
            <h3>BÁO CÁO ngay khi phát hiện dấu hiệu lừa đảo</h3>
            <p>Gọi ngay Tổng đài 156 (miễn phí) hoặc gửi phản ánh lên cổng quốc gia canhbao.khonggianmang.vn để cơ quan chức năng xử lý.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION: Cam Kết "Công Dân Số An Toàn" (Digital Citizen Pledge) -->
    <section class="section section-tinted" id="pledge-section">
      <div class="container">
        <div class="pledge-card-wrapper">
          <div class="pledge-header">
            <div class="pledge-badge-tag">HÀNH ĐỘNG VÌ TỔ QUỐC SỐ</div>
            <h2>Ký cam kết <span class="text-gradient-gold">Công dân số tiên phong</span></h2>
            <p class="pledge-subtitle">
              Trở thành một chiến sĩ trên mặt trận phòng tuyến số. Nhận ngay giấy chứng nhận điện tử để lưu về máy hoặc chia sẻ cùng con cháu, gia đình!
            </p>
          </div>

          <div id="pledge-container">
            <form class="pledge-form" id="pledge-form">
              <div class="pledge-input-group">
                <label for="pledge-name">Họ và Tên của Ông/Bà, Anh/Chị:</label>
                <input type="text" id="pledge-name" class="pledge-input" placeholder="Ví dụ: Nguyễn Văn An" value="${escapeAttr(savedCitizenName)}" required />
              </div>

              <div class="pledge-checkboxes">
                <label class="pledge-item">
                  <input type="checkbox" id="pledge-c1" checked required />
                  <span>Tôi cam kết <strong>TUYỆT ĐỐI KHÔNG cung cấp mã OTP</strong>, mật khẩu ngân hàng, CCCD cho bất kỳ ai qua điện thoại hay tin nhắn.</span>
                </label>
                <label class="pledge-item">
                  <input type="checkbox" id="pledge-c2" checked required />
                  <span>Tôi cam kết <strong>KHÔNG bấm vào link lạ</strong>, không tải ứng dụng không rõ nguồn gốc ngoài kho ứng dụng chính thức.</span>
                </label>
                <label class="pledge-item">
                  <input type="checkbox" id="pledge-c3" checked required />
                  <span>Tôi cam kết <strong>tuyên truyền, nhắc nhở gia đình</strong> và người thân cùng nâng cao cảnh giác trước mọi thủ đoạn lừa đảo số.</span>
                </label>
              </div>

              <div style="text-align:center;margin-top:var(--space-md)">
                <button type="submit" class="btn btn-cta-gold btn-lg">
                  ${icon('pen', 20)}
                  <span>Ký Cam kết & Nhận Chứng nhận</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION: Quick Features / Tool Navigation -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <h2>Công cụ và Tài nguyên <span class="text-gradient">An toàn số</span></h2>
          <p>Nền tảng trang bị toàn diện từ thông tin phong trào, cẩm nang kiến thức đến phòng thực hành tình huống thực tế</p>
        </div>
        <div class="grid-4">
          <button type="button" class="card feature-nav-card" data-nav="campaigns">
            <div class="card-icon" aria-hidden="true">${icon('shield', 28)}</div>
            <h3>Phong trào quốc gia</h3>
            <p>Cập nhật chỉ đạo và chiến dịch an ninh mạng của Nhà nước và cơ quan chức năng</p>
            <span class="card-link-hint">Tìm hiểu ${icon('arrow-right', 16)}</span>
          </button>
          <button type="button" class="card feature-nav-card" data-nav="handbook">
            <div class="card-icon" aria-hidden="true">${icon('book', 28)}</div>
            <h3>Cẩm nang Tự vệ</h3>
            <p>Tổng hợp 24 hình thức lừa đảo phổ biến nhắm đến người cao tuổi, phụ huynh, học sinh, người lao động</p>
            <span class="card-link-hint">Đọc cẩm nang ${icon('arrow-right', 16)}</span>
          </button>
          <button type="button" class="card feature-nav-card" data-nav="tools">
            <div class="card-icon" aria-hidden="true">${icon('search', 28)}</div>
            <h3>Công cụ Kiểm tra</h3>
            <p>Kiểm tra liên kết đáng ngờ qua 3 lớp bảo vệ và phân tích độ mạnh mật khẩu chuẩn quốc tế</p>
            <span class="card-link-hint">Mở công cụ ${icon('arrow-right', 16)}</span>
          </button>
          <button type="button" class="card feature-nav-card" data-nav="lab">
            <div class="card-icon" aria-hidden="true">${icon('flask', 28)}</div>
            <h3>Phòng Lab Thực hành</h3>
            <p>Trải nghiệm các cuộc gọi, tin nhắn, video Deepfake giả lập để rèn phản xạ xử lý an toàn</p>
            <span class="card-link-hint">Thực hành ngay ${icon('arrow-right', 16)}</span>
          </button>
        </div>
      </div>
    </section>

    <!-- SECTION: National Cybersecurity Support Network -->
    <section class="section section-tinted">
      <div class="container">
        <div class="section-header">
          <h2>Mạng lưới hỗ trợ <span class="text-gradient">an ninh mạng quốc gia</span></h2>
          <p>Các trang thông tin chính thống và tổ chức uy tín đồng hành bảo vệ người dân trên không gian mạng</p>
        </div>
        <div class="grid-4">
          <a href="https://tinnhiemmang.vn" target="_blank" rel="noopener noreferrer" class="card network-card">
            <div class="network-icon" aria-hidden="true">${icon('shield-check', 28)}</div>
            <h3 class="network-title">Hệ sinh thái Tín nhiệm mạng</h3>
            <span class="network-domain">tinnhiemmang.vn</span>
            <p class="network-desc">Cổng thông tin giám sát, xác thực và cấp chứng nhận an toàn thông tin số thuộc Trung tâm NCSC (Cục An toàn thông tin — Bộ TT&TT)</p>
            <span class="card-link-hint">Truy cập trang ${icon('external-link', 16)}</span>
          </a>
          <a href="https://web.facebook.com/cschd.gov.vn" target="_blank" rel="noopener noreferrer" class="card network-card">
            <div class="network-icon" aria-hidden="true">${icon('facebook', 28)}</div>
            <h3 class="network-title">Cục An ninh mạng (A05)</h3>
            <span class="network-domain">Trang thông tin chính thức</span>
            <p class="network-desc">Kênh truyền thông chính thống cảnh báo phương thức, thủ đoạn tội phạm mạng của Cục An ninh mạng và phòng, chống tội phạm CNC — Bộ Công an</p>
            <span class="card-link-hint">Truy cập trang ${icon('external-link', 16)}</span>
          </a>
          <a href="https://tingia.gov.vn/" target="_blank" rel="noopener noreferrer" class="card network-card">
            <div class="network-icon" aria-hidden="true">${icon('newspaper', 28)}</div>
            <h3 class="network-title">Trung tâm Xử lý Tin giả Việt Nam</h3>
            <span class="network-domain">tingia.gov.vn</span>
            <p class="network-desc">Tiếp nhận phản ánh, xác minh và công bố tin giả, thông tin xấu độc thuộc Cục Phát thanh, truyền hình và thông tin điện tử (Bộ TT&TT)</p>
            <span class="card-link-hint">Truy cập trang ${icon('external-link', 16)}</span>
          </a>
          <a href="https://chongluadao.vn" target="_blank" rel="noopener noreferrer" class="card network-card">
            <div class="network-icon" aria-hidden="true">${icon('shield', 28)}</div>
            <h3 class="network-title">Tổ chức Chống Lừa Đảo</h3>
            <span class="network-domain">chongluadao.vn</span>
            <p class="network-desc">Dự án xã hội phi lợi nhuận chuyên phát hiện, cảnh báo sớm và bảo vệ người dùng Internet Việt Nam trước các trang web lừa đảo</p>
            <span class="card-link-hint">Truy cập trang ${icon('external-link', 16)}</span>
          </a>
        </div>
      </div>
    </section>
  `;

  // Initialize Cyber Matrix Canvas
  setTimeout(() => {
    state.cyberMatrixController = initCyberMatrix('hero-canvas');
  }, 50);

  // Bind 3D interactive shield on home page
  bind3DShieldInteraction();

  // Run animated number counters for stats
  animateHeroCounters();

  // Bind Shield interactive clicks (Pillars & Pledge)
  bindShieldNavigationClicks();

  // Bind Digital Citizen Pledge Form
  bindPledgeWidget();

  // Bind social links tracking in hero
  bindSocialLinks(el);

  // Bind feature cards / hero CTA navigation
  el.querySelectorAll('[data-nav]').forEach(card => {
    card.addEventListener('click', () => {
      const params = card.dataset.navCategory ? { category: card.dataset.navCategory } : {};
      navigateTo(card.dataset.nav, params);
    });
  });
}

function bindPledgeWidget() {
  const form = document.getElementById('pledge-form');
  const container = document.getElementById('pledge-container');
  if (!form || !container) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('pledge-name');
    const citizenName = nameInput ? nameInput.value.trim() : 'Công Dân An Toàn';
    if (!citizenName) return;

    try { localStorage.setItem(CITIZEN_NAME_KEY, citizenName); } catch { /* bỏ qua */ }
    sound.playSuccessChime();

    const serialNum = `CYSAFE-${Math.floor(10000 + Math.random() * 90000)}`;
    const today = new Date().toLocaleDateString('vi-VN');

    trackCommunityEvent(COMMUNITY_EVENTS.PLEDGE_SIGNED, {
      serial: serialNum,
      nameLength: citizenName.length,
    });

    container.innerHTML = `
      <div class="pledge-certificate" id="pledge-certificate-card">
        <div class="citizen-badge-card">
          <div class="seal-stamp" aria-hidden="true">
            <span>XÁC NHẬN</span>
            <span>${today}</span>
          </div>

          <div class="citizen-badge-icon" aria-hidden="true">${icon('award', 44)}</div>
          <div class="citizen-badge-kicker">
            CHỨNG NHẬN CÔNG DÂN SỐ TIÊN PHONG
          </div>
          <div class="citizen-name">${escapeAttr(citizenName)}</div>
          <div class="citizen-serial">MÃ CHỨNG NHẬN: ${serialNum}</div>

          <p class="citizen-pledge-desc">
            Đã ký <strong>Cam kết Công dân số tiên phong</strong> — thực hành nghiêm nguyên tắc <strong>“3 Không – 2 Phải – 1 Báo cáo”</strong>, góp phần bảo vệ gia đình và cộng đồng trên không gian mạng Việt Nam.
          </p>
          <div class="citizen-site-host">cysafe-website.vercel.app</div>

          <div class="cert-actions-row">
            <button type="button" class="btn btn-cta-gold" id="btn-download-pledge-png">
              ${icon('download', 20)}
              <span>Tải ảnh Chứng nhận (PNG)</span>
            </button>
            <button type="button" class="btn btn-primary" id="btn-share-pledge">
              ${icon('share', 20)}
              <span>Sao chép / Chia sẻ</span>
            </button>
            <button type="button" class="btn btn-secondary" id="btn-reset-pledge">
              ${icon('refresh', 18)}
              <span>Ký cam kết khác</span>
            </button>
          </div>
        </div>
      </div>
    `;

    showToast(`Chúc mừng ${citizenName} đã nhận Chứng nhận Công dân số (${serialNum})!`, 'success');

    const downloadBtn = container.querySelector('#btn-download-pledge-png');
    if (downloadBtn) {
      downloadBtn.addEventListener('click', async () => {
        downloadBtn.disabled = true;
        try {
          await downloadPledgeCertificate({ name: citizenName, serial: serialNum, date: today });
          trackCommunityEvent(COMMUNITY_EVENTS.CERTIFICATE_DOWNLOADED, {
            type: 'pledge',
            serial: serialNum,
          });
          showToast('Đã tải ảnh Chứng nhận (PNG) về máy! Bạn có thể đăng ảnh lên Facebook, Zalo hoặc TikTok kèm #CySafeVietnam.', 'success');
        } catch {
          showToast('Không thể tạo ảnh chứng nhận. Vui lòng thử lại.', 'danger');
        } finally {
          downloadBtn.disabled = false;
        }
      });
    }

    const shareBtn = container.querySelector('#btn-share-pledge');
    if (shareBtn) {
      shareBtn.addEventListener('click', () => {
        const text = `Tôi (${citizenName}) vừa ký cam kết "Công Dân Số Tiên Phong" trên CySafe Vietnam (Mã chứng nhận: ${serialNum}) — cùng thực hiện "3 Không – 2 Phải – 1 Báo cáo" để bảo vệ gia đình trước lừa đảo trực tuyến!`;
        shareContent({
          title: 'Chứng nhận Công dân số tiên phong — CySafe Vietnam',
          text,
          url: `${SITE_URL}/#/home`,
          kind: 'pledge',
        });
      });
    }

    const resetBtn = container.querySelector('#btn-reset-pledge');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        renderHome();
        document.getElementById('pledge-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  });
}

function bind3DShieldInteraction() {
  const container = document.getElementById('hero-shield-3d');
  const card = document.getElementById('shield-card-inner');
  if (!container || !card) return;

  let bounds = null;

  const updateBounds = () => {
    bounds = container.getBoundingClientRect();
  };

  updateBounds();
  window.addEventListener('resize', updateBounds);

  container.addEventListener('mouseenter', () => {
    updateBounds();
    card.classList.add('is-interacting');
  });

  container.addEventListener('mousemove', (e) => {
    if (!bounds) updateBounds();
    const mouseX = e.clientX - bounds.left;
    const mouseY = e.clientY - bounds.top;

    const xRatio = (mouseX - bounds.width / 2) / (bounds.width / 2); // -1 to 1
    const yRatio = (mouseY - bounds.height / 2) / (bounds.height / 2); // -1 to 1

    const clampedX = Math.max(-1, Math.min(1, xRatio));
    const clampedY = Math.max(-1, Math.min(1, yRatio));

    // Dynamic 3D tilt
    const rotateY = (clampedX * 16).toFixed(2);
    const rotateX = (-clampedY * 14).toFixed(2);

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
  });

  container.addEventListener('mouseleave', () => {
    card.classList.remove('is-interacting');
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  });
}

function animateHeroCounters() {
  const counters = document.querySelectorAll('.counter-anim');
  if (!counters.length) return;

  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target, 10) || 0;
    const suffix = counter.dataset.suffix || '';
    const duration = 2000;
    let startTimestamp = null;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Ease-out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      const currentVal = Math.floor(ease * target);

      counter.textContent = currentVal.toLocaleString('en-US') + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        counter.textContent = target.toLocaleString('en-US') + suffix;
      }
    };

    requestAnimationFrame(step);
  });
}

function bindShieldNavigationClicks() {
  // Chips & emblem click -> scroll to 3 Pillars
  const pillarTriggers = document.querySelectorAll('[data-target-pillar]');
  pillarTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const targetId = trigger.dataset.targetPillar;
      const targetEl = document.getElementById(targetId) || document.getElementById('section-pillars');
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (targetId && targetId.startsWith('pillar-')) {
          targetEl.classList.remove('pillar-card-highlight');
          void targetEl.offsetWidth; // trigger reflow
          targetEl.classList.add('pillar-card-highlight');
          setTimeout(() => targetEl.classList.remove('pillar-card-highlight'), 2200);
        }
      }
    });
  });

  // Central 3D star click -> scroll to Pledge section & focus name input
  const starEl = document.getElementById('hero-shield-star');
  if (starEl) {
    starEl.addEventListener('click', (e) => {
      e.stopPropagation();
      const pledgeSection = document.getElementById('pledge-section');
      if (pledgeSection) {
        pledgeSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const nameInput = document.getElementById('pledge-name');
        if (nameInput) {
          setTimeout(() => nameInput.focus(), 650);
        }
      }
    });
  }
}

function renderScanResult(container, result) {
  if (result.error) {
    container.innerHTML = `<div class="scan-result"><div class="scan-result-card warn"><p>⚠️ ${result.message}</p></div></div>`;
    return;
  }

  const statusIcons = { safe: '✅', warn: '⚠️', danger: '🚨' };

  container.innerHTML = `
    <div class="scan-result">
      <div class="scan-result-card ${result.status}">
        <div class="score-display">
          <div class="score-circle ${result.status}">${result.score}</div>
          <div class="score-details">
            <h3>${statusIcons[result.status]} ${result.label}</h3>
            <p style="font-family:var(--font-mono);font-size:0.8rem;color:var(--text-tertiary)">${result.hostname}</p>
          </div>
        </div>
        <p style="margin-bottom:var(--space-lg);font-size:0.9rem;color:var(--text-secondary);line-height:1.7">${result.advice}</p>
        <div class="scan-layers">
          ${result.layers.map(layer => `
            <div class="scan-layer">
              <span class="scan-layer-name">
                <span>${layer.status === 'safe' ? '✅' : layer.status === 'warn' ? '⚠️' : '🚨'}</span>
                ${layer.layerName}
              </span>
              <span class="scan-layer-status badge badge-${layer.status}">${layer.score}/100</span>
            </div>
            ${layer.findings.map(f => `
              <div style="padding:8px 16px 8px 40px;font-size:0.8rem;color:var(--text-tertiary);line-height:1.5">
                ${f.text}
              </div>
            `).join('')}
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

// =============================================
// RENDER: CAMPAIGNS PAGE
// =============================================
function renderCampaigns() {
  const el = document.getElementById('page-campaigns');
  el.innerHTML = `
    <div class="container">
      <div class="section-header" style="padding-top:var(--space-xl)">
        <span class="badge badge-cyan">Cập nhật 2024</span>
        <h2 style="margin-top:var(--space-md)">Phong Trào An Ninh Mạng <span class="text-gradient">Quốc Gia</span></h2>
        <p>Tổng hợp các chiến dịch, chương trình an ninh mạng chính thống từ các cơ quan Nhà nước Việt Nam</p>
      </div>

      <div style="display:flex;flex-direction:column;gap:var(--space-xl)">
        ${campaignsData.map(c => `
          <div class="card campaign-card">
            <div class="campaign-icon">${c.icon}</div>
            <div class="campaign-info">
              <div class="flex-between flex-wrap gap-sm">
                <h3>${c.title}</h3>
                <span class="badge badge-cyan">${c.badge}</span>
              </div>
              <div class="organizer">${c.organizer} • ${c.year}</div>
              <p>${c.summary}</p>
              <ul class="campaign-points">
                ${c.keyPoints.map(p => `<li>${p}</li>`).join('')}
              </ul>
              <div class="campaign-link">
                <a href="${c.link}" target="_blank" rel="noopener" class="btn btn-sm btn-secondary">
                  🔗 Truy cập nguồn chính thức
                </a>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// =============================================
// RENDER: HANDBOOK PAGE
// =============================================
function renderHandbook() {
  const el = document.getElementById('page-handbook');
  const groups = [
    { id: 'all', icon: 'layers', label: `Tất cả (${scamTypesData.length})` },
    { id: 'elderly', icon: 'user-elder', label: 'Người cao tuổi' },
    { id: 'family', icon: 'users', label: 'Phụ huynh & Gia đình' },
    { id: 'youth', icon: 'graduation', label: 'Thanh niên & Sinh viên' },
    { id: 'worker', icon: 'briefcase', label: 'Người lao động & Công sở' },
  ];

  const query = (state.scamSearchQuery || '').trim().toLowerCase();
  const filtered = scamTypesData.filter(scam => {
    const matchesGroup = state.activeFilter === 'all' || scam.group === state.activeFilter;
    if (!matchesGroup) return false;
    if (!query) return true;
    return (
      scam.title.toLowerCase().includes(query) ||
      scam.groupLabel.toLowerCase().includes(query) ||
      scam.scenario.toLowerCase().includes(query) ||
      scam.signs.some(s => s.toLowerCase().includes(query)) ||
      scam.action.toLowerCase().includes(query) ||
      scam.prevention.toLowerCase().includes(query)
    );
  });

  const dangerLabels = { critical: 'Cực kỳ nguy hiểm', high: 'Nguy hiểm cao' };

  el.innerHTML = `
    <div class="container">
      <div class="section-header" style="padding-top:var(--space-xl)">
        <h2>Cẩm Nang <span class="text-gradient">Các Hình Thức Lừa Đảo</span></h2>
        <p>Bộ nhận diện toàn diện các thủ đoạn tội phạm mạng lừa đảo trực tuyến phổ biến tại Việt Nam — Tham khảo Cục An toàn thông tin (Bộ TT&TT) & Cục An ninh mạng (Bộ Công an)</p>
      </div>

      <!-- Thanh công cụ đọc dễ dàng & tìm kiếm -->
      <div class="handbook-toolbar">
        <div class="scam-search-container">
          <div class="scam-search-box">
            <span class="search-icon-prefix" aria-hidden="true">${icon('search', 20)}</span>
            <label for="scam-search-input" class="sr-only">Tìm kiếm hình thức lừa đảo</label>
            <input 
              type="text" 
              id="scam-search-input" 
              placeholder="Tìm theo tên thủ đoạn, dấu hiệu (bắt cóc, cấp cứu, VNeID, Shopee, OTP...)" 
              value="${escapeAttr(state.scamSearchQuery || '')}"
            />
            ${state.scamSearchQuery ? `<button type="button" class="clear-search-btn" id="clear-scam-search" title="Xóa tìm kiếm" aria-label="Xóa nhanh từ khóa tìm kiếm">${icon('x', 18)}</button>` : ''}
          </div>
        </div>
        <div class="handbook-elder-bar">
          <span class="handbook-elder-hint">Khó đọc chữ nhỏ?</span>
          ${renderElderToggle('toolbar')}
        </div>
      </div>

      <!-- Filter Tabs -->
      <div class="filter-tabs" role="tablist" aria-label="Lọc theo nhóm đối tượng" style="margin-bottom:var(--space-2xl);">
        ${groups.map(g => `
          <button type="button" role="tab" aria-selected="${state.activeFilter === g.id}" class="filter-tab ${state.activeFilter === g.id ? 'active' : ''}" data-filter="${g.id}">
            ${icon(g.icon, 18)}
            <span>${g.label}</span>
          </button>
        `).join('')}
      </div>

      ${filtered.length > 0 ? `
        <div class="grid-3">
          ${filtered.map(scam => `
            <article class="card scam-card" data-scam-id="${scam.id}" tabindex="0" role="button" aria-label="Xem chi tiết: ${escapeAttr(scam.title)}">
              <div class="scam-card-header">
                <div class="card-icon" aria-hidden="true">${scam.icon}</div>
                <span class="danger-level badge ${scam.danger === 'critical' ? 'badge-danger' : 'badge-warn'}">${dangerLabels[scam.danger]}</span>
              </div>
              <h3 class="scam-card-title">${scam.title}</h3>
              <div class="scam-target-tag">${icon('target', 16)} <span>${scam.groupLabel}</span></div>
              <p class="scam-preview-sign">${scam.signs[0]}</p>
              <div class="scam-card-footer">
                <span class="scam-detail-btn">Xem chi tiết kịch bản & cách xử lý <span class="arrow">→</span></span>
              </div>
            </article>
          `).join('')}
        </div>
      ` : `
        <div class="empty-search-state">
          <div style="margin-bottom:var(--space-md);color:var(--text-tertiary)">${icon('search', 42)}</div>
          <h3 style="margin-bottom:var(--space-sm)">Không tìm thấy hình thức lừa đảo phù hợp</h3>
          <p style="color:var(--text-secondary);margin-bottom:var(--space-lg);font-size:1rem;">Không có kết quả nào khớp với từ khóa <strong>"${escapeAttr(state.scamSearchQuery)}"</strong> trong nhóm hiện tại.</p>
          <button type="button" class="btn btn-secondary" id="reset-scam-filter">Xem tất cả 24 hình thức</button>
        </div>
      `}
    </div>

    <!-- Modal -->
    <div class="modal-overlay" id="scam-modal" role="dialog" aria-modal="true" aria-labelledby="scam-modal-title" aria-hidden="true">
      <div class="modal">
        <button type="button" class="modal-close" id="modal-close-btn" aria-label="Đóng cửa sổ chi tiết thủ đoạn">✕</button>
        <div id="modal-content"></div>
      </div>
    </div>
  `;

  // Bind Elder-Friendly toggle in toolbar
  bindElderToggles(el);

  // Bind Search Input
  const searchInput = document.getElementById('scam-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.scamSearchQuery = e.target.value;
      renderHandbook();
      // Keep focus on search input and move cursor to end
      const newInput = document.getElementById('scam-search-input');
      if (newInput) {
        newInput.focus();
        newInput.selectionStart = newInput.selectionEnd = newInput.value.length;
      }
    });
  }

  // Bind Clear Search Button
  document.getElementById('clear-scam-search')?.addEventListener('click', () => {
    state.scamSearchQuery = '';
    renderHandbook();
    document.getElementById('scam-search-input')?.focus();
  });

  // Bind Reset Filter Button
  document.getElementById('reset-scam-filter')?.addEventListener('click', () => {
    state.scamSearchQuery = '';
    state.activeFilter = 'all';
    updateRouteParams({ category: null, scam: null });
    renderHandbook();
  });

  // Bind filter tabs
  el.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      state.activeFilter = tab.dataset.filter;
      updateRouteParams({ category: state.activeFilter === 'all' ? null : state.activeFilter, scam: null });
      renderHandbook();
    });
  });

  // Bind scam cards (click + Enter/Space keyboard)
  el.querySelectorAll('.scam-card').forEach(card => {
    const openCard = () => {
      const scam = scamTypesData.find(s => String(s.id) === String(card.dataset.scamId));
      if (scam) showScamModal(scam);
    };
    card.addEventListener('click', openCard);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCard();
      }
    });
  });

  // Bind modal close
  document.getElementById('modal-close-btn')?.addEventListener('click', () => closeScamModal());
  document.getElementById('scam-modal')?.addEventListener('click', e => {
    if (e.target === e.currentTarget) closeScamModal();
  });
}

function showScamModal(scam, { updateUrl = true } = {}) {
  const modal = document.getElementById('scam-modal');
  const content = document.getElementById('modal-content');
  if (!modal || !content) return;

  if (updateUrl) {
    updateRouteParams({
      category: state.activeFilter === 'all' ? null : state.activeFilter,
      scam: scam.id,
    });
  }

  const deepLink = `${SITE_URL}/#/handbook?category=${encodeURIComponent(scam.group)}&scam=${encodeURIComponent(scam.id)}`;

  content.innerHTML = `
    <div style="font-size:2.5rem;margin-bottom:var(--space-md)" aria-hidden="true">${scam.icon}</div>
    <span class="badge ${scam.danger === 'critical' ? 'badge-danger' : 'badge-warn'}" style="margin-bottom:var(--space-md);display:inline-flex">${scam.danger === 'critical' ? 'Cực kỳ nguy hiểm' : 'Nguy hiểm cao'}</span>
    <h2 id="scam-modal-title">${scam.title}</h2>

    <div class="modal-section">
      <h4>${icon('search', 18)} Dấu hiệu nhận biết</h4>
      <ul>
        ${scam.signs.map(s => `<li>${s}</li>`).join('')}
      </ul>
    </div>

    <div class="modal-section scenario">
      <h4>${icon('alert-triangle', 18)} Kịch bản kẻ gian sử dụng</h4>
      <p>${scam.scenario}</p>
    </div>

    <div class="modal-section action">
      <h4>${icon('phone', 18)} Cách xử lý ngay lập tức</h4>
      <p>${scam.action}</p>
    </div>

    <div class="modal-section prevention">
      <h4>${icon('shield-check', 18)} Mẹo phòng tránh dài hạn</h4>
      <p>${scam.prevention}</p>
    </div>

    <div class="modal-share-bar">
      <button type="button" class="btn btn-primary" id="btn-share-scam">
        ${icon('share', 18)}
        <span>Chia sẻ cảnh báo này cho người thân</span>
      </button>
      <button type="button" class="btn btn-secondary" id="btn-close-scam-bottom">
        <span>Đóng</span>
      </button>
    </div>
  `;

  content.querySelector('#btn-share-scam')?.addEventListener('click', () => {
    shareContent({
      title: `Cảnh báo lừa đảo: ${scam.title}`,
      text: `⚠️ Cảnh báo "${scam.title}" (${scam.groupLabel}): ${scam.signs[0]} — Cách xử lý: ${scam.action}`,
      url: deepLink,
      kind: `scam_${scam.id}`,
    });
  });

  content.querySelector('#btn-close-scam-bottom')?.addEventListener('click', () => closeScamModal());

  const modalBox = modal.querySelector('.modal');
  if (modalBox) modalBox.scrollTop = 0;

  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  document.getElementById('modal-close-btn')?.focus();
}

function closeScamModal({ updateUrl = true } = {}) {
  const modal = document.getElementById('scam-modal');
  if (!modal || !modal.classList.contains('active')) return;
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (updateUrl && state.currentPage === 'handbook') {
    updateRouteParams({ scam: null });
  }
}

// =============================================
// RENDER: TOOLS PAGE
// =============================================
function initToolsPage(initialTab = 'scanner') {
  const el = document.getElementById('page-tools');
  const activeTool = initialTab === 'password' ? 'password' : 'scanner';
  el.innerHTML = `
    <div class="container">
      <div class="section-header" style="padding-top:var(--space-xl)">
        <h2>Bộ Công Cụ <span class="text-gradient">Phòng Vệ Số</span></h2>
        <p>Công cụ kiểm tra bảo mật trực tuyến — dữ liệu được xử lý an toàn ngay trên trình duyệt, mật khẩu không bao giờ được gửi đi</p>
      </div>

      <!-- Tool Tabs -->
      <div class="filter-tabs" role="tablist" aria-label="Chọn công cụ kiểm tra" style="margin-bottom:var(--space-2xl)">
        <button type="button" role="tab" aria-selected="${activeTool === 'scanner'}" class="filter-tab ${activeTool === 'scanner' ? 'active' : ''}" data-tool="scanner">
          ${icon('search', 18)}
          <span>Kiểm tra Website</span>
        </button>
        <button type="button" role="tab" aria-selected="${activeTool === 'password'}" class="filter-tab ${activeTool === 'password' ? 'active' : ''}" data-tool="password">
          ${icon('key', 18)}
          <span>Kiểm tra Mật khẩu</span>
        </button>
      </div>

      <div id="tool-content"></div>
    </div>
  `;

  // Bind tool tabs
  el.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      selectTool(tab.dataset.tool, { updateUrl: true });
    });
  });

  selectTool(activeTool, { updateUrl: false });
}

function selectTool(toolName, { updateUrl = true } = {}) {
  const el = document.getElementById('page-tools');
  if (!el) return;
  const normalized = toolName === 'password' ? 'password' : 'scanner';
  el.querySelectorAll('.filter-tab[data-tool]').forEach(t => {
    const isAct = t.dataset.tool === normalized;
    t.classList.toggle('active', isAct);
    t.setAttribute('aria-selected', isAct ? 'true' : 'false');
  });
  if (updateUrl) {
    updateRouteParams({ tab: normalized });
  }
  if (normalized === 'password') renderPasswordTool();
  else renderScannerTool();
}

function renderScannerTool() {
  const container = document.getElementById('tool-content');
  if (!container) return;
  container.innerHTML = `
    <div style="max-width:740px;margin:0 auto">
      <div class="card" style="padding:var(--space-2xl)">
        <h3 style="text-align:center;margin-bottom:var(--space-sm)">${icon('search', 22)} Kiểm Tra Đường Link An Toàn</h3>
        <p style="text-align:center;color:var(--text-secondary);margin-bottom:var(--space-xl);font-size:1rem">
          Kiểm tra địa chỉ trang web qua 3 lớp bảo vệ: Phân tích dấu hiệu giả mạo, Cơ sở dữ liệu Chống Lừa Đảo VN và Google Safe Browsing
        </p>
        <form class="scanner-box" id="tool-scanner-box" autocomplete="off">
          <span class="icon" aria-hidden="true">${icon('link', 20)}</span>
          <label for="tool-url-input" class="sr-only">Địa chỉ đường link cần kiểm tra</label>
          <input type="text" id="tool-url-input" placeholder="Dán đường link cần kiểm tra vào đây (ví dụ: vcb-ebanking.xyz)..." />
          <button type="submit" class="btn btn-primary" id="tool-scan-btn">Quét Ngay</button>
        </form>
        <div id="tool-scan-result" aria-live="polite"></div>

        <div style="margin-top:var(--space-2xl);padding-top:var(--space-xl);border-top:1px solid var(--bg-glass-border)">
          <h4 style="font-size:0.85rem;color:var(--text-tertiary);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:var(--space-md)">Bấm vào ví dụ bên dưới để thử nhanh:</h4>
          <div style="display:flex;flex-wrap:wrap;gap:var(--space-sm)">
            <button type="button" class="btn btn-sm btn-secondary test-url" data-url="https://vietcombank.com.vn">✅ vietcombank.com.vn</button>
            <button type="button" class="btn btn-sm btn-secondary test-url" data-url="http://vcb-ebanking.xyz">🚨 vcb-ebanking.xyz</button>
            <button type="button" class="btn btn-sm btn-secondary test-url" data-url="http://mb-bank-khuyenmai.top/nhan-thuong">🚨 mb-bank-khuyenmai.top</button>
            <button type="button" class="btn btn-sm btn-secondary test-url" data-url="https://google.com">✅ google.com</button>
          </div>
        </div>
      </div>
    </div>
  `;

  // Bind scanner
  const form = document.getElementById('tool-scanner-box');
  const input = document.getElementById('tool-url-input');
  const resultEl = document.getElementById('tool-scan-result');

  const doScan = async () => {
    const url = input.value.trim();
    if (!url) { input.focus(); return; }
    resultEl.innerHTML = `<div class="scanner-loading"><div class="spinner"></div><span>Đang phân tích ${escapeAttr(url)}...</span></div>`;
    const result = await scanURL(url);
    renderScanResult(resultEl, result);
    if (!result.error) {
      trackCommunityEvent(COMMUNITY_EVENTS.URL_SCANNED, {
        hostname: result.hostname || url,
        status: result.status,
        score: result.score,
      });
    }
  };

  form.addEventListener('submit', e => {
    e.preventDefault();
    doScan();
  });

  // Test URL buttons
  container.querySelectorAll('.test-url').forEach(b => {
    b.addEventListener('click', () => {
      input.value = b.dataset.url;
      doScan();
    });
  });
}

function renderPasswordTool() {
  const container = document.getElementById('tool-content');
  if (!container) return;
  container.innerHTML = `
    <div style="max-width:740px;margin:0 auto">
      <div class="card" style="padding:var(--space-2xl)">
        <h3 style="text-align:center;margin-bottom:var(--space-sm)">${icon('key', 22)} Kiểm Tra Độ Mạnh Mật Khẩu</h3>
        <p style="text-align:center;color:var(--text-secondary);margin-bottom:var(--space-xl);font-size:1rem">
          Phân tích hoàn toàn trên trình duyệt của bạn — mật khẩu KHÔNG bao giờ được gửi đến bất kỳ máy chủ nào
        </p>

        <form id="password-check-form" class="password-check-form" autocomplete="off" novalidate>
          <label for="password-input" class="sr-only">Nhập mật khẩu cần kiểm tra độ mạnh</label>
          <div class="password-input-wrapper">
            <input type="password" id="password-input" name="password-check" placeholder="Nhập mật khẩu cần kiểm tra..." autocomplete="off" />
            <button type="button" class="password-toggle" id="pw-toggle" aria-label="Hiện hoặc ẩn mật khẩu" aria-pressed="false" title="Hiện hoặc ẩn mật khẩu">
              ${icon('eye', 22)}
            </button>
          </div>
        </form>
        
        <div class="strength-bar" role="progressbar" aria-label="Độ mạnh mật khẩu" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="strength-progressbar">
          <div class="strength-bar-fill" id="strength-fill" style="width:0%"></div>
        </div>

        <div class="strength-info" id="strength-info" aria-live="polite">
          <p style="color:var(--text-tertiary);font-size:0.95rem">Nhập mật khẩu vào ô trên để xem đánh giá và gợi ý cải thiện...</p>
        </div>
      </div>
    </div>
  `;

  const form = document.getElementById('password-check-form');
  const input = document.getElementById('password-input');
  const toggle = document.getElementById('pw-toggle');
  const fill = document.getElementById('strength-fill');
  const bar = document.getElementById('strength-progressbar');
  const info = document.getElementById('strength-info');

  form.addEventListener('submit', e => e.preventDefault());

  toggle.addEventListener('click', () => {
    const isPass = input.type === 'password';
    input.type = isPass ? 'text' : 'password';
    toggle.setAttribute('aria-pressed', isPass ? 'true' : 'false');
    toggle.innerHTML = isPass ? icon('eye-off', 22) : icon('eye', 22);
  });

  input.addEventListener('input', () => {
    const result = analyzePassword(input.value);
    fill.style.width = result.score + '%';
    fill.style.background = result.color;
    bar?.setAttribute('aria-valuenow', String(result.score));

    if (result.score === 0) {
      info.innerHTML = `<p style="color:var(--text-tertiary);font-size:0.95rem">Nhập mật khẩu vào ô trên để xem đánh giá và gợi ý cải thiện...</p>`;
      return;
    }

    info.innerHTML = `
      <div style="margin-bottom:var(--space-md)">
        <span style="font-size:1rem;color:${result.color};font-weight:700">${result.label}</span>
        <span style="font-size:0.9rem;color:var(--text-tertiary);margin-left:var(--space-sm)">Độ phức tạp: ${result.entropy} bit</span>
      </div>
      <div class="crack-time" style="color:${result.color}">⏱️ ${result.crackTime}</div>
      <p style="font-size:0.88rem;color:var(--text-tertiary);margin-bottom:var(--space-lg)">Thời gian ước tính để kẻ gian dò ra mật khẩu này (với dàn máy tính 10 tỷ phép thử/giây)</p>
      <div style="text-align:left">
        ${result.tips.map(tip => `
          <div class="password-tip-item">
            ${tip}
          </div>
        `).join('')}
      </div>
    `;
  });
}

// =============================================
// RENDER: LAB PAGE — Delegated to Data-Driven Module (src/js/lab.js)
// =============================================

// =============================================
// RENDER: QUIZ PAGE (CSI)
// =============================================
function initQuizPage() {
  state.quizStarted = false;
  state.quizCurrentQ = 0;
  state.quizAnswers = [];
  state.quizFinished = false;
  renderQuizStart();
}

function renderQuizStart() {
  const el = document.getElementById('page-quiz');
  el.innerHTML = `
    <div class="container">
      <div style="max-width:600px;margin:0 auto;text-align:center;padding-top:var(--space-xl)">
        <div style="font-size:4rem;margin-bottom:var(--space-lg)">🧠</div>
        <h2>${questionsData.quizTitle}</h2>
        <p style="color:var(--text-secondary);margin:var(--space-lg) 0;font-size:1.05rem;line-height:1.8">${questionsData.quizDescription}</p>

        <div class="grid-2" style="margin:var(--space-2xl) 0">
          ${questionsData.pillars.map(p => `
            <div class="card" style="text-align:center;padding:var(--space-lg)">
              <div style="font-size:1.6rem;margin-bottom:var(--space-sm)">${p.icon}</div>
              <h4 style="font-size:0.85rem;color:${p.color}">${p.name}</h4>
            </div>
          `).join('')}
        </div>

        <p style="color:var(--text-tertiary);font-size:0.85rem;margin-bottom:var(--space-xl)">
          📝 ${questionsData.questions.length} câu hỏi tình huống • ⏱️ Khoảng 5-7 phút • 🏆 Nhận chứng nhận CySafe
        </p>

        <button class="btn btn-primary btn-lg" id="start-quiz-btn">Bắt Đầu Kiểm Tra →</button>
      </div>
    </div>
  `;

  document.getElementById('start-quiz-btn').addEventListener('click', () => {
    state.quizStarted = true;
    renderQuizQuestion();
  });
}

function renderQuizQuestion() {
  const el = document.getElementById('page-quiz');
  const questions = questionsData.questions;
  const q = questions[state.quizCurrentQ];
  const progress = ((state.quizCurrentQ) / questions.length) * 100;

  el.innerHTML = `
    <div class="container">
      <div class="quiz-container" style="padding-top:var(--space-xl)">
        <div class="quiz-progress-bar">
          <div class="quiz-progress-fill" style="width:${progress}%"></div>
        </div>

        <div class="quiz-question-num">
          Câu ${state.quizCurrentQ + 1} / ${questions.length} • 
          ${questionsData.pillars.find(p => p.id === q.pillar)?.icon} ${questionsData.pillars.find(p => p.id === q.pillar)?.name}
        </div>

        <div class="quiz-question">${q.question}</div>

        <div class="quiz-options">
          ${q.options.map((opt, i) => `
            <button class="quiz-option" data-index="${i}" data-score="${opt.score}">
              ${opt.text}
            </button>
          `).join('')}
        </div>
      </div>
    </div>
  `;

  el.querySelectorAll('.quiz-option').forEach(opt => {
    opt.addEventListener('click', () => {
      const score = parseInt(opt.dataset.score);
      const bestScore = Math.max(...q.options.map(o => o.score));

      // Highlight correct/wrong
      el.querySelectorAll('.quiz-option').forEach(o => {
        o.style.pointerEvents = 'none';
        const s = parseInt(o.dataset.score);
        if (s === bestScore) o.classList.add('correct');
        if (o === opt && score !== bestScore) o.classList.add('wrong');
      });

      state.quizAnswers.push({
        questionId: q.id,
        pillar: q.pillar,
        score,
        maxScore: bestScore
      });

      setTimeout(() => {
        state.quizCurrentQ++;
        if (state.quizCurrentQ >= questions.length) {
          renderQuizResult();
        } else {
          renderQuizQuestion();
        }
      }, 1200);
    });
  });
}

function renderQuizResult() {
  const el = document.getElementById('page-quiz');

  // Calculate scores per pillar
  const pillarScores = {};
  questionsData.pillars.forEach(p => {
    pillarScores[p.id] = { total: 0, max: 0, name: p.name, icon: p.icon, color: p.color };
  });

  state.quizAnswers.forEach(a => {
    pillarScores[a.pillar].total += a.score;
    pillarScores[a.pillar].max += a.maxScore;
  });

  const totalScore = state.quizAnswers.reduce((s, a) => s + a.score, 0);
  const maxTotal = state.quizAnswers.reduce((s, a) => s + a.maxScore, 0);
  const percentage = Math.round((totalScore / maxTotal) * 100);

  let grade, gradeClass;
  if (percentage >= 80) { grade = 'Xuất sắc'; gradeClass = 'high'; }
  else if (percentage >= 60) { grade = 'Khá'; gradeClass = 'medium'; }
  else { grade = 'Cần Cải Thiện'; gradeClass = 'low'; }

  const pillarList = Object.entries(pillarScores).map(([, data]) => ({
    name: data.name,
    icon: data.icon,
    color: data.color,
    pct: data.max > 0 ? Math.round((data.total / data.max) * 100) : 0,
  }));

  const savedName = (() => {
    try { return localStorage.getItem(CITIZEN_NAME_KEY) || ''; } catch { return ''; }
  })();
  const certDate = new Date().toLocaleDateString('vi-VN', { day: '2-digit', month: 'long', year: 'numeric' });

  trackCommunityEvent(COMMUNITY_EVENTS.QUIZ_COMPLETED, {
    score: percentage,
    grade,
    totalScore,
    maxTotal,
  });

  el.innerHTML = `
    <div class="container">
      <div class="quiz-container quiz-result" id="quiz-result" style="padding-top:var(--space-xl)">
        <span class="badge badge-cyan">Kết quả đánh giá</span>
        <h2 style="margin-top:var(--space-md)">Chỉ Số An Toàn Số (CSI) Của Bạn</h2>

        <div class="csi-score-big ${gradeClass}">${percentage}</div>
        <p style="color:var(--text-secondary);font-size:1.25rem;font-weight:700">${grade}</p>
        <p style="color:var(--text-tertiary);font-size:0.95rem;margin-top:var(--space-sm)">${totalScore} / ${maxTotal} điểm</p>

        <div class="pillar-scores">
          ${pillarList.map(data => `
              <div class="pillar-score-item">
                <div class="pillar-name">${data.icon} ${data.name}</div>
                <div class="pillar-value" style="color:${data.color}">${data.pct}%</div>
                <div class="pillar-bar">
                  <div class="pillar-bar-fill" style="width:${data.pct}%;background:${data.color}"></div>
                </div>
              </div>
            `).join('')}
        </div>

        <!-- Certificate -->
        <div class="cert-card" id="quiz-cert-card">
          <div class="cert-content">
            <div class="cert-title">CHỨNG CHỈ NĂNG LỰC AN TOÀN SỐ</div>
            <div class="cert-shield-icon" aria-hidden="true">${icon('award', 44)}</div>
            <div class="cert-name text-gradient">CySafe Certified</div>
            <div class="cert-holder-name" id="quiz-cert-holder-display">${escapeAttr(savedName || 'Công dân số Việt Nam')}</div>
            <div class="cert-grade-line">${grade} — ${percentage}/100 điểm CSI</div>
            <div class="cert-slogan-pill">3 Không – 2 Phải – 1 Báo cáo</div>
            <div class="cert-date">${certDate} • cysafe-website.vercel.app</div>
          </div>
        </div>

        <!-- Nhập tên in lên ảnh chứng nhận -->
        <div class="cert-name-editor">
          <label for="quiz-cert-name-input">Họ và tên ghi trên Chứng chỉ khi tải ảnh:</label>
          <input type="text" id="quiz-cert-name-input" class="pledge-input" placeholder="Nhập họ tên của bạn (ví dụ: Trần Thị Mai)..." value="${escapeAttr(savedName)}" />
        </div>

        <div class="cert-actions-row" style="margin-top:var(--space-xl)">
          <button type="button" class="btn btn-cta-gold" id="btn-download-quiz-png">
            ${icon('download', 20)}
            <span>Tải ảnh Chứng nhận (PNG)</span>
          </button>
          <button type="button" class="btn btn-primary" id="btn-share-quiz">
            ${icon('share', 20)}
            <span>Sao chép / Chia sẻ kết quả</span>
          </button>
          <button type="button" class="btn btn-secondary" id="retake-quiz">
            ${icon('refresh', 18)}
            <span>Làm Lại</span>
          </button>
          <button type="button" class="btn btn-secondary" id="back-home-btn">
            ${icon('home', 18)}
            <span>Về Trang Chủ</span>
          </button>
        </div>
      </div>
    </div>
  `;

  const nameInput = document.getElementById('quiz-cert-name-input');
  const nameDisplay = document.getElementById('quiz-cert-holder-display');
  nameInput?.addEventListener('input', () => {
    const val = nameInput.value.trim();
    if (nameDisplay) nameDisplay.textContent = val || 'Công dân số Việt Nam';
    try { if (val) localStorage.setItem(CITIZEN_NAME_KEY, val); } catch { /* bỏ qua */ }
  });

  document.getElementById('btn-download-quiz-png')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    btn.disabled = true;
    const holder = nameInput?.value.trim() || 'Công dân số Việt Nam';
    try {
      await downloadQuizCertificate({
        name: holder,
        score: percentage,
        grade,
        date: certDate,
        pillars: pillarList,
      });
      trackCommunityEvent(COMMUNITY_EVENTS.CERTIFICATE_DOWNLOADED, {
        type: 'quiz_csi',
        score: percentage,
        grade,
      });
      showToast('Đã tải ảnh Chứng chỉ CySafe Certified (PNG) về máy! Hãy đăng lên Facebook/TikTok kèm #CySafeVietnam.', 'success');
    } catch {
      showToast('Không thể tạo ảnh chứng chỉ. Vui lòng thử lại.', 'danger');
    } finally {
      btn.disabled = false;
    }
  });

  document.getElementById('btn-share-quiz')?.addEventListener('click', () => {
    const holder = nameInput?.value.trim() || 'Tôi';
    const text = `${holder} vừa đạt ${percentage}/100 điểm Chỉ số An toàn Số (CSI — Xếp loại: ${grade}) trên CySafe Vietnam! Cùng kiểm tra kỹ năng nhận diện lừa đảo trực tuyến và thực hành "3 Không – 2 Phải – 1 Báo cáo".`;
    shareContent({
      title: `Chứng chỉ CySafe Certified — ${percentage}/100 điểm CSI`,
      text,
      url: `${SITE_URL}/#/quiz`,
      kind: 'quiz_csi',
    });
  });

  document.getElementById('retake-quiz')?.addEventListener('click', () => {
    initQuizPage();
  });

  document.getElementById('back-home-btn')?.addEventListener('click', () => {
    navigateTo('home');
  });
}

// =============================================
// INITIALIZE APP
// =============================================
function initApp() {
  // Khôi phục trạng thái Chế độ chữ lớn đã lưu
  try {
    if (localStorage.getItem(ELDER_MODE_KEY) === '1') {
      document.body.classList.add('elder-friendly-mode');
    }
  } catch { /* bỏ qua */ }

  // Render pages container
  document.querySelector('#app').innerHTML = `
    <a href="#main-content" class="skip-link">Chuyển thẳng tới nội dung chính</a>
    <header class="header">
      <div class="header-inner">
        <a href="#/home" class="logo" data-page="home" aria-label="CySafe Vietnam — Về Trang chủ">
          <div class="logo-icon" aria-hidden="true">${icon('shield-check', 24)}</div>
          <span>Cy<span class="logo-accent">Safe</span></span>
        </a>
        <nav class="nav" id="main-nav" aria-label="Điều hướng chính">
          <a href="#/home" class="nav-link active" data-page="home">Trang Chủ</a>
          <a href="#/campaigns" class="nav-link" data-page="campaigns">Phong Trào</a>
          <a href="#/handbook" class="nav-link" data-page="handbook">Cẩm Nang</a>
          <a href="#/tools" class="nav-link" data-page="tools">Công Cụ</a>
          <a href="#/lab" class="nav-link" data-page="lab">Phòng Lab</a>
          <a href="#/quiz" class="nav-link" data-page="quiz">Kiểm Tra CSI</a>
        </nav>
        <div class="header-actions">
          ${renderElderToggle('header')}
          <button type="button" class="mobile-toggle" id="mobile-toggle" aria-label="Mở hoặc đóng trình đơn điều hướng" aria-expanded="false" aria-controls="main-nav">
            ${icon('menu', 24)}
          </button>
        </div>
      </div>
    </header>

    <main id="main-content" tabindex="-1">
      <div id="page-home" class="page-section active"></div>
      <div id="page-campaigns" class="page-section"></div>
      <div id="page-handbook" class="page-section"></div>
      <div id="page-tools" class="page-section"></div>
      <div id="page-lab" class="page-section"></div>
      <div id="page-quiz" class="page-section"></div>
      <div id="page-survey" class="page-section"></div>
      <div id="page-survey-results" class="page-section"></div>
    </main>

    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="#/home" class="logo" data-page="home">
              <div class="logo-icon" aria-hidden="true">${icon('shield-check', 24)}</div>
              <span>Cy<span class="logo-accent">Safe</span></span>
            </a>
            <p>Nền tảng cộng đồng phi lợi nhuận nhằm nâng cao nhận thức của người dân Việt Nam — đặc biệt là người cao tuổi và các gia đình — về an toàn thông tin và phòng chống lừa đảo trực tuyến.</p>
            <div class="footer-social-block">
              <span class="footer-social-title">Theo dõi kênh truyền thông chính thức:</span>
              ${renderSocialLinks('footer')}
            </div>
          </div>
          <div class="footer-col">
            <h4>Tài Nguyên</h4>
            <a href="#/campaigns" data-page="campaigns">Phong trào Quốc gia</a>
            <a href="#/handbook" data-page="handbook">Cẩm nang Lừa đảo</a>
            <a href="#/tools" data-page="tools">Công cụ Kiểm tra</a>
            <a href="#/lab" data-page="lab">Phòng Lab Thực hành</a>
            <a href="#/quiz" data-page="quiz">Kiểm tra Chỉ số CSI</a>
            <a href="#/survey" data-page="survey">Khảo sát & Góp ý</a>
            <a href="#/survey-results" data-page="survey-results">Tổng hợp Kết quả Khảo sát</a>
          </div>
          <div class="footer-col">
            <h4>Nguồn Chính Thống</h4>
            <a href="https://khonggianmang.vn" target="_blank" rel="noopener noreferrer">khonggianmang.vn</a>
            <a href="https://tinnhiemmang.vn" target="_blank" rel="noopener noreferrer">tinnhiemmang.vn</a>
            <a href="https://chongluadao.vn" target="_blank" rel="noopener noreferrer">chongluadao.vn</a>
            <a href="https://tingia.gov.vn" target="_blank" rel="noopener noreferrer">tingia.gov.vn</a>
          </div>
          <div class="footer-col">
            <h4>Đường Dây Nóng (24/7)</h4>
            <a href="tel:02432096789">${icon('phone', 16)} 024.3209.6789 (NCSC)</a>
            <a href="tel:156">${icon('phone', 16)} 156 (Báo cuộc gọi/tin nhắn lừa đảo)</a>
            <a href="tel:113">${icon('siren', 16)} 113 (Cảnh sát Phản ứng nhanh)</a>
            <a href="tel:111">${icon('baby', 16)} 111 (Bảo vệ Trẻ em)</a>
          </div>
        </div>
        <div class="footer-bottom">
          <p>© 2024–2026 CySafe Vietnam — Dự án cộng đồng phi lợi nhuận nâng cao nhận thức an ninh mạng toàn dân</p>
          <p style="margin-top:4px">Tham chiếu: Cục An toàn thông tin (Bộ TT&TT) • NCSC • Cục An ninh mạng (Bộ Công an) • Chống Lừa Đảo VN</p>
        </div>
      </div>
    </footer>

    <!-- Floating Feedback & Rating Button -->
    <a href="#/survey"
       data-page="survey"
       class="floating-feedback-btn"
       id="floating-feedback-btn"
       title="Đánh giá & Đóng góp ý kiến cho CySafe Vietnam"
       aria-label="Đánh giá và đóng góp ý kiến — mở trang khảo sát CySafe">
      <div class="feedback-btn-icon-wrap" aria-hidden="true">
        ${icon('message', 18)}
        <span class="feedback-pulse-dot"></span>
      </div>
      <div class="feedback-btn-text">
        <span class="feedback-btn-main">
          Đánh giá & Góp ý
        </span>
        <span class="feedback-btn-sub">Khảo sát người dùng</span>
      </div>
    </a>
  `;

  // Bind navigation links
  document.querySelectorAll('[data-page]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(el.dataset.page);
    });
  });

  // Bind Elder-Friendly toggle in Header & social links in Footer
  bindElderToggles(document);
  bindSocialLinks(document);

  // Cập nhật trực tiếp bộ đếm cộng đồng khi có sự kiện mới
  window.addEventListener('cysafe:track', () => {
    const bar = document.getElementById('community-counter-bar');
    if (bar) {
      const wrapper = document.createElement('div');
      wrapper.innerHTML = renderCommunityCounterStrip().trim();
      bar.replaceWith(wrapper.firstElementChild);
    }
  });

  // Track feedback button click
  document.getElementById('floating-feedback-btn')?.addEventListener('click', () => {
    trackCommunityEvent(COMMUNITY_EVENTS.FEEDBACK_OPENED, { destination: 'internal_survey' });
  });

  // Mobile toggle
  document.getElementById('mobile-toggle')?.addEventListener('click', (e) => {
    const nav = document.getElementById('main-nav');
    const isOpen = nav?.classList.toggle('mobile-open');
    e.currentTarget.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Keyboard shortcut: Escape closes modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeScamModal();
      closeLabOutcomeModal();
    }
  });

  // Lắng nghe thay đổi hash (Back/Forward hoặc đổi link)
  window.addEventListener('hashchange', () => renderRoute());

  // Render route hiện tại (hỗ trợ cả khi DOM đã sẵn sàng hoặc vừa DOMContentLoaded)
  renderRoute();
}

// Start the app on DOMContentLoaded (hoặc chạy ngay nếu module nạp sau khi DOM sẵn sàng)
if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', initApp, { once: true });
} else {
  initApp();
}
