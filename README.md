# Stratum

Stratum is an accumulating visual field: sessions leave traces, traces gather into layers, and the archive takes shape over time.

This branch contains a runnable Vite implementation alongside preserved recovery artifacts and project handoffs. Reconstructed implementation is clearly separated from recovered originals.

## Run locally

Requirements: Node.js 18+.

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

Microphone capture requires browser permission and a secure browser context (HTTPS or localhost).

## Current Vite build

- Pointer Events support mouse, touch, and stylus input.
- Hold-to-record microphone interaction with explicit stream, analyser, audio-context, and animation-frame cleanup.
- Live frequency-field canvas visualization.
- Deterministic session geometry derived from sampled audio structure.
- Session view and accumulated Master Stratum / tree-ring view.
- Local browser persistence under `mandal-app-sessions-v2`.
- PNG export and explicit local archive clearing.
- Modular source: `audio.js`, `renderer.js`, `storage.js`, `store.js`, `ui.js`, and `utils.js`.

The visualization represents sampled structure. It does not infer emotion, personality, diagnosis, or personal meaning. Data remains in the local browser; remote accounts and synchronization are not implemented.

## Project structure

- `src/` — current Vite implementation.
- `archive/` — preserved recovered source and style artifacts.
- `docs/PROJECT-HANDOFF.md` — recovery provenance, prior architecture, and outstanding source gaps.
- `docs/INTERACTIVE-WEBSITE-DIRECTION.md` — scrapbook / associative website direction.
- `docs/RECOVERY-AND-UPGRADE-LOG.md` — what was reconstructed and what remains outstanding.

## Recovery status

The historical September Vite source was described in earlier project conversations, but its individual original files were not available in the recovery material. This Vite app is a new runnable reconstruction based on the documented architecture and upgrade list; it is not represented as a verbatim restoration.

The recovered standalone Frequency Field HTML prototype is retained in `archive/Mandal_App_Recovered_Document.docx.txt`. Its extracted source is incomplete and remains an archive artifact, not the active app.

## Still to merge

The project handoffs, PRD, developer task list, UX/UI brief, practitioner guide, geometry model, privacy / anti-overuse principles, Launch Bridge Packet, and any newer HTTP/HTML prototype can be added as original materials. They have not been replaced or fabricated here. Once added, the build can be reconciled against them.

See [the recovery and upgrade log](docs/RECOVERY-AND-UPGRADE-LOG.md) for implementation details and limits.
