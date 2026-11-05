/**
 * CySafe Vietnam - Xuất ảnh Chứng nhận số (PNG)
 * -------------------------------------------------------------
 * Vẽ trực tiếp bằng HTML5 <canvas> thuần (không cần html2canvas)
 * để giữ dung lượng bundle tối thiểu.
 *
 * Khung ảnh 1080 x 1350 (tỉ lệ 4:5) — hiển thị tốt trên bảng tin
 * Facebook và khung dọc TikTok.
 *
 * Nội dung bắt buộc trên ảnh:
 *  - Họ tên người dùng
 *  - Mã chứng nhận (CYSAFE-xxxxx) hoặc Điểm số CSI
 *  - Khẩu hiệu "3 Không – 2 Phải – 1 Báo cáo"
 *  - Địa chỉ website cysafe-website.vercel.app
 */

import { SITE_HOST, CAMPAIGN_SLOGAN, CAMPAIGN_HASHTAG } from './config.js';

const W = 1080;
const H = 1350;

const C = {
  paper: '#FAF9F5',
  paperDeep: '#F3F0E8',
  ink: '#141413',
  inkSoft: '#3D3D3A',
  inkMute: '#5E5D59',
  clay: '#A6461F',
  clayDeep: '#7E3214',
  navy: '#1D4E7A',
  gold: '#B7862B',
  goldSoft: '#F3E3BC',
  line: '#E3DDD0',
};

const SERIF = '"Source Serif 4", Georgia, "Times New Roman", serif';
const SANS = '"Be Vietnam Pro", "Segoe UI", Roboto, Arial, sans-serif';
const MONO = '"JetBrains Mono", "Courier New", monospace';

async function ensureFonts() {
  if (!document.fonts?.load) return;
  try {
    await Promise.all([
      document.fonts.load(`700 80px ${SERIF}`),
      document.fonts.load(`600 40px ${SERIF}`),
      document.fonts.load(`400 30px ${SANS}`),
      document.fonts.load(`700 30px ${SANS}`),
      document.fonts.load(`500 30px ${MONO}`),
    ]);
  } catch { /* dùng font dự phòng */ }
}

function fitText(ctx, text, maxWidth, startSize, minSize, weight, family) {
  let size = startSize;
  do {
    ctx.font = `${weight} ${size}px ${family}`;
    if (ctx.measureText(text).width <= maxWidth) break;
    size -= 2;
  } while (size > minSize);
  return size;
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = String(text).split(/\s+/);
  let line = '';
  let lines = [];
  words.forEach(word => {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  });
  if (line) lines.push(line);
  lines.forEach((l, i) => ctx.fillText(l, x, y + i * lineHeight));
  return lines.length;
}

function drawShield(ctx, cx, cy, scale, fill, stroke) {
  // Khiên + dấu tích (viewBox 24x24)
  const shield = new Path2D('M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z');
  const check = new Path2D('M8.5 12l2.5 2.5 4.5-5');
  ctx.save();
  ctx.translate(cx - 12 * scale, cy - 12 * scale);
  ctx.scale(scale, scale);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.fillStyle = fill;
  ctx.fill(shield);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 1.4;
  ctx.stroke(shield);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 1.9;
  ctx.stroke(check);
  ctx.restore();
}

function drawSeal(ctx, cx, cy, r, topText, bottomText) {
  ctx.save();
  // vòng ngoài
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = C.goldSoft;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = C.gold;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, r - 14, 0, Math.PI * 2);
  ctx.lineWidth = 1.5;
  ctx.setLineDash([4, 6]);
  ctx.stroke();
  ctx.setLineDash([]);

  drawShield(ctx, cx, cy - 10, 2.6, C.clay, C.clayDeep);

  ctx.fillStyle = C.clayDeep;
  ctx.textAlign = 'center';
  ctx.font = `700 20px ${SANS}`;
  ctx.fillText(topText, cx, cy + r * 0.52);
  ctx.font = `500 17px ${MONO}`;
  ctx.fillText(bottomText, cx, cy + r * 0.52 + 24);
  ctx.restore();
}

function drawFrame(ctx) {
  // nền giấy
  ctx.fillStyle = C.paper;
  ctx.fillRect(0, 0, W, H);

  // hoa văn chấm nhẹ tạo chất liệu giấy
  ctx.fillStyle = 'rgba(20,20,19,0.035)';
  for (let y = 40; y < H; y += 28) {
    for (let x = 40 + ((y / 28) % 2) * 14; x < W; x += 28) {
      ctx.beginPath();
      ctx.arc(x, y, 1.1, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // khung viền kép
  ctx.strokeStyle = C.clay;
  ctx.lineWidth = 6;
  ctx.strokeRect(36, 36, W - 72, H - 72);
  ctx.strokeStyle = C.gold;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(54, 54, W - 108, H - 108);

  // góc trang trí
  const corner = (x, y, sx, sy) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sx, sy);
    ctx.strokeStyle = C.clay;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 46);
    ctx.lineTo(0, 0);
    ctx.lineTo(46, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 7, 0, Math.PI * 2);
    ctx.fillStyle = C.gold;
    ctx.fill();
    ctx.restore();
  };
  corner(72, 72, 1, 1);
  corner(W - 72, 72, -1, 1);
  corner(72, H - 72, 1, -1);
  corner(W - 72, H - 72, -1, -1);
}

function drawHeader(ctx) {
  ctx.font = `700 46px ${SERIF}`;
  const cyW = ctx.measureText('Cy').width;
  const safeW = ctx.measureText('Safe').width;
  const textW = cyW + safeW;
  const shieldW = 16 * 2.2;
  const gap = 16;
  const totalW = shieldW + gap + textW;
  const startX = (W - totalW) / 2;
  const iconCx = startX + shieldW / 2;
  const textStartX = startX + shieldW + gap;

  drawShield(ctx, iconCx, 148, 2.2, C.clay, C.clayDeep);

  ctx.textAlign = 'left';
  ctx.fillStyle = C.ink;
  ctx.fillText('Cy', textStartX, 164);
  ctx.fillStyle = C.clay;
  ctx.fillText('Safe', textStartX + cyW, 164);

  ctx.textAlign = 'center';
  ctx.fillStyle = C.inkMute;
  ctx.font = `600 20px ${SANS}`;
  ctx.fillText('NỀN TẢNG PHÒNG VỆ SỐ TOÀN DÂN', W / 2, 206);

  ctx.strokeStyle = C.line;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(180, 240);
  ctx.lineTo(W - 180, 240);
  ctx.stroke();
}

function drawFooter(ctx) {
  // Dải khẩu hiệu
  const bandY = H - 290;
  ctx.fillStyle = C.clay;
  ctx.fillRect(110, bandY, W - 220, 92);
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.font = `700 38px ${SERIF}`;
  ctx.fillText(CAMPAIGN_SLOGAN, W / 2, bandY + 59);

  ctx.fillStyle = C.ink;
  ctx.font = `600 30px ${MONO}`;
  ctx.fillText(SITE_HOST, W / 2, H - 140);
  ctx.fillStyle = C.clay;
  ctx.font = `700 26px ${SANS}`;
  ctx.fillText(CAMPAIGN_HASHTAG, W / 2, H - 100);
}

function canvasToPNG(canvas, filename) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => {
      if (!blob) return reject(new Error('Không tạo được ảnh'));
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      resolve(blob);
    }, 'image/png');
  });
}

function createCanvas() {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  return canvas;
}

function slug(str) {
  return String(str || 'cong-dan')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase() || 'cong-dan';
}

/**
 * Chứng nhận "Công dân số tiên phong" sau khi ký cam kết.
 * @param {{name: string, serial: string, date: string}} data
 */
export async function downloadPledgeCertificate({ name, serial, date }) {
  await ensureFonts();
  const canvas = createCanvas();
  const ctx = canvas.getContext('2d');
  drawFrame(ctx);
  drawHeader(ctx);

  ctx.textAlign = 'center';
  ctx.fillStyle = C.clay;
  ctx.font = `700 26px ${SANS}`;
  ctx.fillText('GIẤY CHỨNG NHẬN', W / 2, 318);

  ctx.fillStyle = C.ink;
  ctx.font = `700 56px ${SERIF}`;
  ctx.fillText('Công dân số tiên phong', W / 2, 390);

  ctx.fillStyle = C.inkSoft;
  ctx.font = `400 28px ${SANS}`;
  ctx.fillText('Trân trọng chứng nhận Ông/Bà', W / 2, 470);

  const nameSize = fitText(ctx, name, W - 260, 84, 40, 700, SERIF);
  ctx.font = `700 ${nameSize}px ${SERIF}`;
  ctx.fillStyle = C.clayDeep;
  ctx.fillText(name, W / 2, 570);

  ctx.strokeStyle = C.gold;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(260, 606);
  ctx.lineTo(W - 260, 606);
  ctx.stroke();

  ctx.fillStyle = C.inkSoft;
  ctx.font = `400 28px ${SANS}`;
  wrapText(
    ctx,
    'Đã ký Cam kết Công dân số: không cung cấp OTP, không bấm link lạ và chủ động nhắc nhở gia đình cùng cảnh giác trước lừa đảo trực tuyến.',
    W / 2, 664, W - 280, 42
  );

  drawSeal(ctx, W / 2, 880, 104, 'ĐÃ XÁC NHẬN', date);

  ctx.fillStyle = C.ink;
  ctx.font = `600 30px ${MONO}`;
  ctx.fillText(`Mã chứng nhận: ${serial}`, W / 2, 1030);

  drawFooter(ctx);
  return canvasToPNG(canvas, `chung-nhan-cysafe-${slug(name)}-${serial}.png`);
}

/**
 * Chứng chỉ "CySafe Certified" sau bài kiểm tra CSI.
 * @param {{name: string, score: number, grade: string, date: string, pillars: Array<{name:string,pct:number}>}} data
 */
export async function downloadQuizCertificate({ name, score, grade, date, pillars = [] }) {
  await ensureFonts();
  const canvas = createCanvas();
  const ctx = canvas.getContext('2d');
  drawFrame(ctx);
  drawHeader(ctx);

  ctx.textAlign = 'center';
  ctx.fillStyle = C.clay;
  ctx.font = `700 26px ${SANS}`;
  ctx.fillText('CHỨNG CHỈ NĂNG LỰC AN TOÀN SỐ', W / 2, 318);

  ctx.fillStyle = C.ink;
  ctx.font = `700 60px ${SERIF}`;
  ctx.fillText('CySafe Certified', W / 2, 392);

  const displayName = name || 'Công dân số';
  const nameSize = fitText(ctx, displayName, W - 260, 72, 38, 700, SERIF);
  ctx.font = `700 ${nameSize}px ${SERIF}`;
  ctx.fillStyle = C.clayDeep;
  ctx.fillText(displayName, W / 2, 486);

  // Vòng điểm CSI
  const cx = W / 2;
  const cy = 650;
  const r = 118;
  ctx.lineCap = 'round';
  ctx.lineWidth = 22;
  ctx.strokeStyle = C.line;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = score >= 80 ? '#1E6B52' : score >= 60 ? C.gold : C.clay;
  ctx.beginPath();
  ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * Math.max(0, Math.min(100, score))) / 100);
  ctx.stroke();

  ctx.fillStyle = C.ink;
  ctx.font = `700 96px ${SERIF}`;
  ctx.fillText(String(score), cx, cy + 22);
  ctx.fillStyle = C.inkMute;
  ctx.font = `600 22px ${SANS}`;
  ctx.fillText('ĐIỂM CSI / 100', cx, cy + 60);

  ctx.fillStyle = C.ink;
  ctx.font = `700 36px ${SERIF}`;
  ctx.fillText(`Xếp loại: ${grade}`, W / 2, 836);

  // Điểm theo trụ cột
  ctx.font = `500 24px ${SANS}`;
  const colW = (W - 260) / Math.max(1, pillars.length);
  pillars.slice(0, 4).forEach((p, i) => {
    const x = 130 + colW * i + colW / 2;
    ctx.fillStyle = C.inkSoft;
    wrapText(ctx, p.name, x, 896, colW - 20, 28);
    ctx.fillStyle = C.navy;
    ctx.font = `700 30px ${SANS}`;
    ctx.fillText(`${p.pct}%`, x, 975);
    ctx.font = `500 24px ${SANS}`;
  });

  ctx.fillStyle = C.inkMute;
  ctx.font = `500 24px ${SANS}`;
  ctx.fillText(`Cấp ngày ${date}`, W / 2, 1030);

  drawFooter(ctx);
  return canvasToPNG(canvas, `cysafe-certified-${slug(displayName)}-${score}diem.png`);
}

