export function mean(values) {
  if (!values.length) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function variance(values) {
  if (!values.length) return 0;
  const average = mean(values);
  return mean(values.map((value) => (value - average) ** 2));
}

export function countPeaks(values, threshold = 0.5) {
  let peaks = 0;
  for (let i = 1; i < values.length - 1; i += 1) {
    if (values[i] > threshold && values[i] > values[i - 1] && values[i] >= values[i + 1]) peaks += 1;
  }
  return peaks;
}

export function clamp(value, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

export function hashNumbers(values) {
  // Stable FNV-1a hash: same sampled data always produces the same geometry.
  let hash = 2166136261;
  for (const value of values) {
    const quantized = Math.round(clamp(value) * 10000);
    hash ^= quantized;
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function formatDuration(milliseconds = 0) {
  const seconds = Math.max(0, Math.round(milliseconds / 1000));
  return seconds < 60 ? seconds + 's' : Math.floor(seconds / 60) + 'm ' + (seconds % 60) + 's';
}
