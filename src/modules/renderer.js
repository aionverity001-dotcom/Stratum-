import { clamp, countPeaks, hashNumbers, mean, variance } from './utils.js';

export function createMandala(samples, timestamp = Date.now()) {
  const amplitudes = samples.map((sample) => clamp(Number(sample.amplitude) || 0));
  const average = mean(amplitudes);
  const spread = Math.sqrt(variance(amplitudes));
  const peaks = countPeaks(amplitudes, Math.max(0.12, average));
  const seed = hashNumbers(amplitudes);
  const symmetry = 6 + (seed % 7);
  return {
    rings: 4 + Math.round(clamp(spread * 5, 0, 1) * 8),
    density: clamp(average * 2.4, 0.08, 0.9),
    rotation: (peaks * 15 + (seed % 360)) % 360,
    symmetry,
    hue: Math.floor((timestamp / 86400000) % 360),
    seed,
    timestamp
  };
}

export function createRenderer(canvas) {
  const context = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let dpr = 1;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function clear() {
    context.clearRect(0, 0, width, height);
  }

  function drawLive(sample) {
    clear();
    const cx = width / 2;
    const cy = height / 2;
    const radius = Math.min(width, height) * 0.12;
    const amplitude = clamp(sample?.amplitude || 0);
    const spectrum = sample?.spectrum || [];
    context.save();
    context.translate(cx, cy);
    const glow = context.createRadialGradient(0, 0, 0, 0, 0, radius * (2 + amplitude * 2));
    glow.addColorStop(0, 'rgba(232,199,129,0.32)');
    glow.addColorStop(1, 'rgba(232,199,129,0)');
    context.fillStyle = glow;
    context.beginPath();
    context.arc(0, 0, radius * (2 + amplitude * 2), 0, Math.PI * 2);
    context.fill();
    const bars = 72;
    for (let i = 0; i < bars; i += 1) {
      const angle = (i / bars) * Math.PI * 2;
      const value = spectrum[Math.floor(i * spectrum.length / bars)] || 0;
      const inner = radius * 1.25;
      const outer = inner + value * Math.min(width, height) * 0.22;
      context.strokeStyle = 'hsla(' + Math.round((i / bars) * 360) + ',65%,68%,' + (0.18 + value * 0.75) + ')';
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
      context.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer);
      context.stroke();
    }
    context.fillStyle = 'rgba(232,199,129,0.8)';
    context.beginPath();
    context.arc(0, 0, radius * (0.55 + amplitude), 0, Math.PI * 2);
    context.fill();
    context.restore();
  }

  function drawMandala(mandala, progress = 1, center = null, maxRadius = null) {
    if (!mandala) return;
    clear();
    const cx = center?.x ?? width / 2;
    const cy = center?.y ?? height / 2;
    const radius = maxRadius ?? Math.min(width, height) * 0.38;
    context.save();
    context.translate(cx, cy);
    context.rotate((mandala.rotation * Math.PI) / 180);
    for (let ring = 0; ring < mandala.rings; ring += 1) {
      const ringProgress = clamp((progress * mandala.rings - ring), 0, 1);
      if (!ringProgress) continue;
      const r = radius * ((ring + 1) / mandala.rings) * ringProgress;
      const segments = mandala.symmetry * (ring + 1);
      context.strokeStyle = 'hsla(' + mandala.hue + ',65%,68%,' + (0.18 + mandala.density * ringProgress * 0.7) + ')';
      context.lineWidth = 0.7 + mandala.density * 1.8;
      context.beginPath();
      context.arc(0, 0, r, 0, Math.PI * 2);
      context.stroke();
      for (let i = 0; i < segments; i += 1) {
        const angle = (i / segments) * Math.PI * 2;
        const next = ((i + 1) / segments) * Math.PI * 2;
        const control = (angle + next) / 2;
        const controlRadius = r * (1 + mandala.density * 0.24);
        context.beginPath();
        context.moveTo(Math.cos(angle) * r, Math.sin(angle) * r);
        context.quadraticCurveTo(Math.cos(control) * controlRadius, Math.sin(control) * controlRadius, Math.cos(next) * r, Math.sin(next) * r);
        context.stroke();
      }
    }
    context.restore();
  }

  function drawMaster(sessions) {
    clear();
    if (!sessions.length) {
      context.fillStyle = 'rgba(236,232,224,0.55)';
      context.textAlign = 'center';
      context.font = '14px system-ui';
      context.fillText('No accumulated sessions yet', width / 2, height / 2);
      return;
    }
    const cx = width / 2;
    const cy = height / 2;
    const maxRadius = Math.min(width, height) * 0.42;
    const step = maxRadius / Math.max(sessions.length, 8);
    sessions.forEach((session, index) => {
      if (!session.mandala) return;
      const inner = index * step;
      const outer = (index + 1) * step;
      const m = session.mandala;
      context.save();
      context.translate(cx, cy);
      context.rotate((m.rotation * Math.PI) / 180);
      context.strokeStyle = 'hsla(' + m.hue + ',65%,68%,0.72)';
      context.lineWidth = 1;
      context.beginPath();
      context.arc(0, 0, inner, 0, Math.PI * 2);
      context.arc(0, 0, outer, 0, Math.PI * 2);
      context.stroke();
      const count = m.symmetry * 3;
      for (let i = 0; i < count; i += 1) {
        const angle = (i / count) * Math.PI * 2;
        context.beginPath();
        context.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
        context.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer);
        context.stroke();
      }
      context.restore();
    });
  }

  resize();
  return { resize, clear, drawLive, drawMandala, drawMaster };
}
