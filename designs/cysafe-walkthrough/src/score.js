kit.score(function (S, T) {
  // Tempo: calm, editorial walkthrough pace
  const BPM = 88;
  const B = 60 / BPM;
  S.tempo(BPM, { t0: T['s01-intro'] });

  // Instruments
  S.program('pad', 'pad', { rev: 0.5, gain: -4 });
  S.program('keys', 'ep', { rev: 0.3, gain: -2 });
  S.program('mallet', 'marimba', { gain: -1 });
  S.program('bass', 'bass', { gain: -3 });

  // === Scene 1: Intro — atmospheric, building tension then warmth ===
  // Pad entrance
  S.note('pad', 'D3', { t: T['s01-intro'], dur: 8, vel: 28 });
  S.note('pad', 'A3', { t: T['s01-intro'], dur: 8, vel: 22 });

  // Scam message pops
  S.fx('pop', T['s01-intro'] + 0.3, { vel: 40 });
  S.fx('pop', T['s01-intro'] + 1.1, { vel: 45 });
  S.fx('pop', T['s01-intro'] + 1.9, { vel: 50 });

  // Shield arrival
  S.fx('revswell', T['s01-intro'] + 4, { dur: 1.2, vel: 55 });
  S.fx('whoosh', T['s01-intro'] + 5, { dur: 0.6, vel: 45 });

  // Blocking X marks (stamps synchronized with badges at constant tempo: 4.80s, 5.30s, 5.80s)
  S.fx('click', T['s01-intro'] + 4.80, { vel: 55 });
  S.fx('click', T['s01-intro'] + 5.30, { vel: 55 });
  S.fx('click', T['s01-intro'] + 5.80, { vel: 55 });

  // Homepage reveal — warmth
  S.chord('keys', ['D3', 'F#3', 'A3', 'D4'], { t: T['s01-intro'] + 9, dur: 4, vel: 42 });
  S.note('mallet', 'D5', { t: T['s01-intro'] + 9.5, dur: 0.8, vel: 38 });
  S.note('mallet', 'A4', { t: T['s01-intro'] + 10.2, dur: 0.8, vel: 35 });

  // Rule badges
  S.fx('pop', T['s01-intro'] + 11, { vel: 40 });
  S.fx('pop', T['s01-intro'] + 11.3, { vel: 42 });
  S.fx('pop', T['s01-intro'] + 11.6, { vel: 44 });

  // Pad sustain through rest of scene
  S.note('pad', 'D3', { t: T['s01-intro'] + 10, dur: 10, vel: 25 });

  // === Scene 2: Handbook — steady, informational ===
  S.note('pad', 'G3', { t: T['s02-handbook'], dur: 12, vel: 24 });
  S.chord('keys', ['G3', 'B3', 'D4'], { t: T['s02-handbook'] + 1, dur: 6, vel: 38 });

  // Mallet ostinato (light)
  S.pattern('mallet', 'x.x.x...', { from: S.toBeat(T['s02-handbook'] + 2), repeat: 6, pitch: ['D5', 'G4', 'B4'], vel: 32 });

  // Filter click
  S.fx('click', T['s02-handbook'] + 4, { vel: 42 });

  // Grid appear
  S.fx('pop', T['s02-handbook'] + 5, { vel: 35 });

  // Bass enters gently
  S.note('bass', 'G2', { t: T['s02-handbook'] + 4, dur: 4, vel: 50 });
  S.note('bass', 'D2', { t: T['s02-handbook'] + 8, dur: 4, vel: 48 });

  // Card click to open modal
  S.fx('click', T['s02-handbook'] + 16, { vel: 52 });

  // Modal open
  S.fx('whoosh', T['s02-handbook'] + 16.5, { dur: 0.4, vel: 40 });
  S.chord('keys', ['E3', 'G3', 'B3', 'D4'], { t: T['s02-handbook'] + 16.5, dur: 5, vel: 35 });

  // Second half pad
  S.note('pad', 'D3', { t: T['s02-handbook'] + 14, dur: 16, vel: 22 });

  // === Scene 3: Tools — more active, scanning rhythm ===
  S.note('pad', 'A3', { t: T['s03-tools'], dur: 8, vel: 22 });

  // URL input click
  S.fx('click', T['s03-tools'] + 5.0, { vel: 40 });

  // "Quét Ngay" button click
  S.fx('click', T['s03-tools'] + 8.3, { vel: 52 });

  // Scanning ticks (layers checking)
  S.fx('tick', T['s03-tools'] + 9.2, { vel: 35 });
  S.fx('tick', T['s03-tools'] + 10.4, { vel: 38 });
  S.fx('tick', T['s03-tools'] + 11.6, { vel: 40 });

  // Check marks
  S.fx('ding', T['s03-tools'] + 9.4, { vel: 35 });
  S.fx('ding', T['s03-tools'] + 10.6, { vel: 38 });
  S.fx('ding', T['s03-tools'] + 11.8, { vel: 40 });

  // DANGER result
  S.fx('thud', T['s03-tools'] + 12.5, { vel: 55 });
  S.chord('keys', ['C4', 'E4', 'G4'], { t: T['s03-tools'] + 12.5, dur: 3, vel: 42 });

  // Tab switch click & whoosh
  S.fx('click', T['s03-tools'] + 17.7, { vel: 45 });
  S.fx('whoosh', T['s03-tools'] + 17.9, { dur: 0.5, vel: 40 });

  // Password input click
  S.fx('click', T['s03-tools'] + 19.2, { vel: 40 });

  // Password meter fill
  S.note('mallet', 'C5', { t: T['s03-tools'] + 20.5, dur: 0.5, vel: 30 });
  S.note('mallet', 'E5', { t: T['s03-tools'] + 21.8, dur: 0.5, vel: 33 });
  S.note('mallet', 'G5', { t: T['s03-tools'] + 23.0, dur: 0.5, vel: 36 });
  S.fx('chime', T['s03-tools'] + 23.6, { vel: 48 });

  // Bass
  S.note('bass', 'A2', { t: T['s03-tools'] + 2, dur: 6, vel: 48 });
  S.note('bass', 'E2', { t: T['s03-tools'] + 10, dur: 4, vel: 50 });

  S.note('pad', 'E3', { t: T['s03-tools'] + 14, dur: 16, vel: 22 });

  // === Scene 4: Lab — most dynamic, dramatic Deepfake reveal ===
  S.note('pad', 'D3', { t: T['s04-lab'], dur: 7, vel: 25 });
  S.chord('keys', ['D3', 'F3', 'A3'], { t: T['s04-lab'] + 0.8, dur: 4, vel: 40 });

  // Header & channel pills pop
  S.fx('pop', T['s04-lab'] + 0.8, { vel: 35 });

  // Bass enters
  S.note('bass', 'D2', { t: T['s04-lab'] + 2, dur: 5, vel: 48 });

  // Phone ring & incoming Deepfake call
  S.fx('revswell', T['s04-lab'] + 6.8, { dur: 0.8, vel: 45 });
  S.fx('pop', T['s04-lab'] + 7.5, { vel: 50 });

  // Tension pad under Deepfake call
  S.note('pad', 'C3', { t: T['s04-lab'] + 8, dur: 12, vel: 30 });
  S.note('bass', 'C2', { t: T['s04-lab'] + 8, dur: 10, vel: 50 });

  // Deepfake warning spots (clicked at 13.5s, 15.5s, 17.5s)
  S.fx('click', T['s04-lab'] + 13.5, { vel: 46 });
  S.fx('ding', T['s04-lab'] + 13.6, { vel: 36 });

  S.fx('click', T['s04-lab'] + 15.5, { vel: 48 });
  S.fx('ding', T['s04-lab'] + 15.6, { vel: 38 });

  S.fx('click', T['s04-lab'] + 17.5, { vel: 50 });
  S.fx('ding', T['s04-lab'] + 17.6, { vel: 40 });

  // Decision tree reveals at 20.0s
  S.fx('whoosh', T['s04-lab'] + 20.0, { dur: 0.5, vel: 42 });
  S.chord('keys', ['F3', 'A3', 'C4'], { t: T['s04-lab'] + 20.0, dur: 3, vel: 36 });

  // Choice A clicked at 23.0s
  S.fx('click', T['s04-lab'] + 23.0, { vel: 54 });

  // Outcome victory banner at 24.5s
  S.fx('chime', T['s04-lab'] + 24.5, { vel: 55 });
  S.chord('keys', ['G3', 'B3', 'D4', 'G4'], { t: T['s04-lab'] + 24.5, dur: 6, vel: 40 });
  S.note('bass', 'G2', { t: T['s04-lab'] + 24.5, dur: 6, vel: 50 });
  S.note('pad', 'D3', { t: T['s04-lab'] + 24.5, dur: 10, vel: 25 });

  // === Scene 5: Quiz — lighter, achievement feel ===
  S.note('pad', 'G3', { t: T['s05-quiz'], dur: 8, vel: 22 });
  S.chord('keys', ['G3', 'B3', 'D4', 'G4'], { t: T['s05-quiz'] + 0.8, dur: 4, vel: 38 });

  // Progress bar fill
  S.note('mallet', 'G4', { t: T['s05-quiz'] + 1.2, dur: 0.5, vel: 28 });
  S.note('mallet', 'B4', { t: T['s05-quiz'] + 1.8, dur: 0.5, vel: 30 });
  S.note('mallet', 'D5', { t: T['s05-quiz'] + 2.4, dur: 0.5, vel: 32 });

  // Radar result card reveal & expand
  S.fx('pop', T['s05-quiz'] + 3.0, { vel: 38 });
  S.fx('revswell', T['s05-quiz'] + 3.5, { dur: 1.2, vel: 40 });
  S.fx('sparkle', T['s05-quiz'] + 4.8, { vel: 48 });

  // Pledge box enters before certificate
  S.fx('pop', T['s05-quiz'] + 6.0, { vel: 40 });

  // Name input click
  S.fx('click', T['s05-quiz'] + 7.4, { vel: 44 });

  // "Ký Cam Kết" button click
  S.fx('click', T['s05-quiz'] + 10.5, { vel: 52 });

  // Code badge reveal
  S.fx('ding', T['s05-quiz'] + 10.8, { vel: 50 });

  // Certificate celebration chime & keys chord
  S.fx('chime', T['s05-quiz'] + 11.2, { vel: 55 });
  S.chord('keys', ['G3', 'B3', 'D4', 'G4'], { t: T['s05-quiz'] + 11.2, dur: 5, vel: 38 });

  // "Chia sẻ ngay" button click & copied toast
  S.fx('click', T['s05-quiz'] + 13.6, { vel: 48 });
  S.fx('pop', T['s05-quiz'] + 13.8, { vel: 44 });

  S.note('bass', 'G2', { t: T['s05-quiz'] + 2, dur: 4, vel: 45 });
  S.note('pad', 'D3', { t: T['s05-quiz'] + 10, dur: 10, vel: 22 });

  // === Scene 6: CTA — resolving, warm, final ===
  S.note('pad', 'D3', { t: T['s06-cta'], dur: 15, vel: 28 });
  S.note('pad', 'A3', { t: T['s06-cta'], dur: 15, vel: 22 });

  S.chord('keys', ['D3', 'F#3', 'A3', 'D4'], { t: T['s06-cta'] + 0.5, dur: 6, vel: 45 });

  // Rule badges landing
  S.fx('pop', T['s06-cta'] + 1.5, { vel: 48 });
  S.fx('pop', T['s06-cta'] + 1.9, { vel: 50 });
  S.fx('pop', T['s06-cta'] + 2.3, { vel: 52 });

  // Hotlines
  S.fx('pop', T['s06-cta'] + 4, { vel: 35 });

  // URL reveal — the big moment
  S.run('mallet', ['D5', 'F#5', 'A5', 'D6'], { t: T['s06-cta'] + 5.5, step: 0.12, vel: 42, cresc: 6 });

  // Final chord resolving
  S.chord('keys', ['D3', 'A3', 'D4', 'F#4'], { t: T['s06-cta'] + 7, dur: 8, vel: 40 });
  S.note('bass', 'D2', { t: T['s06-cta'] + 7, dur: 8, vel: 50 });

  // Master
  S.master({ gain: -6, fadeOut: 1.5 });
});

