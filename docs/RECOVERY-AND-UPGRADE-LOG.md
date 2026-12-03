# Stratum recovery and Vite implementation log

## What this branch now contains

This branch keeps three kinds of project material distinct:

1. **Recovered originals** in `archive/`. These are historical artifacts and are not silently rewritten.
2. **Working direction and handoff notes** in `docs/`. These describe the intended experience and the provenance / gaps in the recovery.
3. **Runnable Vite application scaffold** in the repository root and `src/`. This is a new implementation based on the recovered behavior and documented upgrade requirements, not a claim that the missing September source has been restored verbatim.

## Vite implementation

- Vite 5.4-compatible project structure.
- Browser-native canvas rendering.
- Pointer Events for mouse, touch, and stylus input.
- Audio capture module owns its MediaStream, AudioContext, analyser, animation frame, and cleanup.
- Deterministic geometry: sampled amplitude data is hashed to derive symmetry and rotation; no random geometry is used.
- Local session persistence uses `mandal-app-sessions-v2`, with cautious migration from two legacy key names.
- Modules are separated into audio, renderer, storage, store, UI, and utility functions.
- PNG export and explicit local archive deletion are included.

## Important behavior and limits

- The browser microphone prompt requires a secure context (HTTPS or localhost) and user permission.
- Recording is held while the pointer is down and ends on pointer release, cancellation, focus loss, or page visibility loss.
- The archive is local to the browser. No account service, remote sync, or server storage is implemented.
- The visualization maps sampled audio structure to geometry. It does not infer emotion, personality, diagnosis, or personal meaning.
- This is a first runnable reconstruction, not a verified restoration of the missing original Vite source. It should be run through `npm install`, `npm run dev`, and `npm run build` in a local development environment before being treated as release-ready.

## Preserved recovery material

- `archive/Mandal_App_Recovered_Document.docx.txt`: recovered document containing the standalone voice-reactive HTML prototype and tree-ring design notes. The extracted source ends partway through the delete-control wiring.
- `archive/recovered-ui-styles.css`: separate recovered CSS block.
- `docs/PROJECT-HANDOFF.md`: project identity, prior source inventory, missing files, and recovery provenance.
- `docs/INTERACTIVE-WEBSITE-DIRECTION.md`: visitor-facing scrapbook / associative website direction.

## Still expected from the project owner

The PRD, developer task list, UX/UI brief, practitioner guide, geometry model, privacy / anti-overuse principles, Launch Bridge Packet, and any newer HTTP/HTML prototype or developer handoffs should be added as their original files when supplied. They should be preserved with their original names and provenance; this implementation should then be reconciled against them rather than replacing them.
