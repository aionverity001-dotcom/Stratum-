export function createAudioCapture(onSample, onError = () => {}) {
  let stream = null;
  let context = null;
  let analyser = null;
  let source = null;
  let frame = 0;
  let active = false;
  let samples = [];

  async function start() {
    if (active) return;
    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error('Microphone capture is not available in this browser context.');
    }

    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) throw new Error('Web Audio is not supported by this browser.');

      context = new AudioContextClass();
      if (context.state === 'suspended') await context.resume();
      analyser = context.createAnalyser();
      analyser.fftSize = 512;
      analyser.smoothingTimeConstant = 0.72;
      source = context.createMediaStreamSource(stream);
      source.connect(analyser);
      active = true;
      samples = [];

      const buffer = new Uint8Array(analyser.frequencyBinCount);
      const tick = () => {
        if (!active || !analyser) return;
        analyser.getByteFrequencyData(buffer);
        const spectrum = Array.from(buffer, (value) => value / 255);
        const amplitude = spectrum.reduce((sum, value) => sum + value, 0) / Math.max(1, spectrum.length);
        const sample = { time: performance.now(), amplitude, spectrum };
        samples.push(sample);
        onSample(sample);
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    } catch (error) {
      await stop();
      onError(error);
      throw error;
    }
  }

  async function stop() {
    active = false;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    try { source?.disconnect(); } catch {}
    source = null;
    analyser = null;
    if (stream) stream.getTracks().forEach((track) => track.stop());
    stream = null;
    if (context && context.state !== 'closed') {
      try { await context.close(); } catch (error) { console.warn('Audio context close failed:', error); }
    }
    context = null;
    return samples.slice();
  }

  function getSamples() {
    return samples.slice();
  }

  return { start, stop, getSamples, isActive: () => active };
}
