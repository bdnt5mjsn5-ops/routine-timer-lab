# Routine Timer Lab 0.1

This is a disposable PWA feasibility experiment, not the full Routine Timer product. No personal information, backend, external library or paid service is required. Diagnostic logs and session state are stored only in browser local storage. The source is suitable for a public GitHub Pages repository; do not upload personal data or private project documents.

## Publish with GitHub Pages
1. On GitHub create a public repository named `routine-timer-lab` (initialize with a README if desired).
2. Unzip the archive. Upload the files INSIDE the extracted folder to the repository root using Add file > Upload files. Commit the files to main. If a README exists, replacing it is optional.
3. In Settings > Pages select Deploy from a branch, main, / (root), and Save. Use the actual site URL shown by Pages once deployment succeeds.
4. Open that HTTPS URL in Safari on the iPhone. Share > Add to Home Screen; enable Open as Web App if offered. Open from the new icon while online and verify Offline cache ready, then reopen once.

## Tests
Use 15 seconds per activity (45 seconds total), sound and voice enabled, and audible media volume. First tap Test sound & voice; if one fails, record it. Start a new run for each test, and record what you actually hear as well as the log. Expected speech: Stretch at start, Breathe at +15s, Relax at +30s, Routine complete at +45s. Chimes are expected at +15, +30 and +45s. Do not run tests while driving or doing anything requiring attention.

- Visible app throughout (do not let it auto-lock).
- Lock immediately after the start speech; unlock after 50 seconds (or longer if needed). Do not unlock at activity boundaries.
- Switch to another app for 50 seconds; return.
- Repeat visible and locked tests with music playing.
- Offline: enable Airplane Mode and verify Wi-Fi is off, close/reopen from the Home Screen after caching, repeat a visible test; optionally repeat locked.

After each run copy/save the diagnostic log, and note the chimes and spoken words heard on time, missed, or late. A log of requested sound is not proof it was heard. The deadline engine catches up after suspension; late alerts (>1 second, or multiple missed boundaries) are deliberately skipped. No background workaround is included. The prototype uses wall-clock timestamps; manual device clock changes can affect it. It does not implement push notifications or native Lock Screen controls. Audio/voice behavior and storage persistence are unverified on iOS. Voice availability varies. A passing short test does not establish long-duration reliability. Keep logs locally unless you choose to share them.

The archive is ready for static hosting; no build command or package installation is required. For updates change the service worker cache version to avoid serving stale assets. No app store or Xcode required for this experiment.
