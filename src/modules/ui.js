export function mountUI(root) {
  root.innerHTML = `
    <div class="app-shell">
      <header class="topbar">
        <div><div class="eyebrow">Accumulated field / living archive</div><h1>STRATUM</h1></div>
        <button class="toggle-switch" id="account-toggle" type="button" aria-pressed="true">Local archive: on</button>
      </header>
      <main class="stage">
        <canvas id="mandalaCanvas" aria-label="Frequency field visualization"></canvas>
        <section class="floating left"><h2>Frequency Field</h2><p>Hold to speak. Release to let the session settle into a trace. The geometry records the sampled structure, not a reading of the speaker.</p></section>
        <section class="floating right"><div class="stat-value" id="session-count">0</div><div class="stat-label">Accumulated sessions</div><div class="status" id="status">Ready</div></section>
        <div class="view-toggle" role="group" aria-label="Visualization view">
          <button class="active" data-view="session" type="button">Session</button>
          <button data-view="master" type="button">Master Stratum</button>
        </div>
        <div class="instruction" id="instruction">Press and hold the field to record</div>
        <button class="voice-button" id="voice-button" type="button" aria-label="Hold to record"><span class="voice-core"></span></button>
      </main>
      <footer class="controls">
        <button class="control-button" id="info-button" type="button">Info</button>
        <button class="control-button" id="export-button" type="button">Export PNG</button>
        <button class="control-button danger" id="clear-button" type="button">Clear archive</button>
      </footer>
      <div class="modal-overlay" id="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div class="modal-card"><h2 id="modal-title">Clear local archive?</h2><p id="modal-message">This removes the saved sessions from this browser.</p><div class="modal-actions"><button class="secondary" id="modal-cancel" type="button">Cancel</button><button class="primary" id="modal-confirm" type="button">Confirm</button></div></div>
      </div>
    </div>`;
  return {
    canvas: root.querySelector('#mandalaCanvas'),
    voice: root.querySelector('#voice-button'),
    count: root.querySelector('#session-count'),
    status: root.querySelector('#status'),
    instruction: root.querySelector('#instruction'),
    toggle: root.querySelector('#account-toggle'),
    modal: root.querySelector('#modal'),
    modalTitle: root.querySelector('#modal-title'),
    modalMessage: root.querySelector('#modal-message')
  };
}
