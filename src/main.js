import './styles.css';
import { createAudioCapture } from './modules/audio.js';
import { createRenderer, createMandala } from './modules/renderer.js';
import { createStore } from './modules/store.js';
import { loadSessions, saveSessions, clearSessions } from './modules/storage.js';
import { mountUI } from './modules/ui.js';

const ui = mountUI(document.querySelector('#app'));
const renderer = createRenderer(ui.canvas);
const store = createStore({
  sessions: loadSessions(),
  currentView: 'session',
  currentSession: null,
  recording: false,
  archiveEnabled: true,
  modalAction: null,
  lastSample: null
});

let pointerId = null;
let resizeObserver = null;
let audioStartPromise = null;
const audio = createAudioCapture(
  (sample) => {
    store.setState({ lastSample: sample });
    renderer.drawLive(sample);
  },
  (error) => setStatus(error.message || 'Microphone unavailable')
);

function setStatus(message) {
  ui.status.textContent = message;
}

function render() {
  const state = store.getState();
  ui.count.textContent = String(state.sessions.length);
  ui.toggle.textContent = state.archiveEnabled ? 'Local archive: on' : 'Local archive: off';
  ui.toggle.setAttribute('aria-pressed', String(state.archiveEnabled));
  document.querySelectorAll('[data-view]').forEach((button) => {
    button.classList.toggle('active', button.dataset.view === state.currentView);
  });
  if (state.recording && state.lastSample) renderer.drawLive(state.lastSample);
  else if (state.currentView === 'master') renderer.drawMaster(state.sessions);
  else if (state.currentSession?.mandala) renderer.drawMandala(state.currentSession.mandala);
  else renderer.clear();
}

async function beginRecording(event) {
  if (store.getState().recording) return;
  if (event?.pointerId !== undefined) pointerId = event.pointerId;
  try {
    const current = { id: crypto.randomUUID(), startTime: Date.now(), endTime: null, duration: 0, samples: [], mandala: null };
    store.setState({ recording: true, currentSession: current, lastSample: null });
    ui.voice.classList.add('active');
    ui.instruction.textContent = 'Recording… release to process';
    setStatus('Microphone active');
    audioStartPromise = audio.start();
    await audioStartPromise;
    if (!store.getState().recording) await audio.stop();
  } catch (error) {
    store.setState({ recording: false, currentSession: null });
    ui.voice.classList.remove('active');
    ui.instruction.textContent = 'Press and hold the field to record';
    setStatus(error.message || 'Microphone permission unavailable');
  }
}

async function endRecording() {
  const state = store.getState();
  if (!state.recording) return;
  if (audioStartPromise) {
    try { await audioStartPromise; } catch {}
  }
  const latest = store.getState();
  if (!latest.recording || !latest.currentSession) {
    await audio.stop();
    audioStartPromise = null;
    return;
  }
  const samples = await audio.stop();
  audioStartPromise = null;
  const ended = Date.now();
  const session = {
    ...state.currentSession,
    endTime: ended,
    duration: ended - state.currentSession.startTime,
    samples: samples.map((sample) => ({ time: sample.time, amplitude: sample.amplitude })),
  };
  session.mandala = createMandala(samples, session.startTime);
  const sessions = state.archiveEnabled ? [...state.sessions, session] : state.sessions;
  if (state.archiveEnabled) saveSessions(sessions);
  store.setState({ recording: false, currentSession: session, sessions, currentView: 'session', lastSample: null });
  ui.voice.classList.remove('active');
  ui.instruction.textContent = 'Session settled into geometry';
  setStatus('Session complete · ' + Math.round(session.duration / 1000) + 's');
  renderer.drawMandala(session.mandala, 1);
  pointerId = null;
}

function showModal(title, message, action) {
  ui.modalTitle.textContent = title;
  ui.modalMessage.textContent = message;
  store.setState({ modalAction: action });
  ui.modal.classList.add('active');
}

function closeModal() {
  ui.modal.classList.remove('active');
  store.setState({ modalAction: null });
}

ui.voice.addEventListener('pointerdown', (event) => {
  event.preventDefault();
  ui.voice.setPointerCapture?.(event.pointerId);
  beginRecording(event);
});
ui.voice.addEventListener('pointerup', (event) => {
  if (pointerId === null || event.pointerId === pointerId) endRecording();
});
ui.voice.addEventListener('pointercancel', endRecording);
ui.voice.addEventListener('lostpointercapture', () => {
  if (store.getState().recording) endRecording();
});
window.addEventListener('pointerup', () => {
  if (store.getState().recording) endRecording();
});
window.addEventListener('blur', () => {
  if (store.getState().recording) endRecording();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && store.getState().recording) endRecording();
});

document.querySelectorAll('[data-view]').forEach((button) => {
  button.addEventListener('click', () => {
    store.setState({ currentView: button.dataset.view });
    render();
  });
});

ui.toggle.addEventListener('click', () => {
  const enabled = !store.getState().archiveEnabled;
  store.setState({ archiveEnabled: enabled });
  render();
});

document.querySelector('#info-button').addEventListener('click', () => {
  showModal('About this field', 'Audio samples are converted into repeatable geometric parameters. The visualization does not infer emotion, personality, health, or meaning. Sessions remain in this browser unless you export or clear them.', closeModal);
});

document.querySelector('#export-button').addEventListener('click', () => {
  const link = document.createElement('a');
  link.download = 'stratum-' + store.getState().currentView + '-' + Date.now() + '.png';
  link.href = ui.canvas.toDataURL('image/png');
  link.click();
  setStatus('PNG export created');
});

document.querySelector('#clear-button').addEventListener('click', () => {
  showModal('Clear local archive?', 'This permanently removes saved sessions from this browser.', () => {
    clearSessions();
    store.setState({ sessions: [], currentSession: null, currentView: 'master' });
    closeModal();
    render();
    setStatus('Local archive cleared');
  });
});

document.querySelector('#modal-cancel').addEventListener('click', closeModal);
document.querySelector('#modal-confirm').addEventListener('click', () => {
  const action = store.getState().modalAction;
  if (typeof action === 'function') action();
});
ui.modal.addEventListener('click', (event) => {
  if (event.target === ui.modal) closeModal();
});

resizeObserver = new ResizeObserver(() => {
  renderer.resize();
  render();
});
resizeObserver.observe(ui.canvas.parentElement);
window.addEventListener('beforeunload', () => {
  if (store.getState().recording) audio.stop();
  resizeObserver?.disconnect();
});

store.subscribe(render);
render();
