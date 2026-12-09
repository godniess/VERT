VERT — VOLLEYBALL TRYOUT TRAINING
================================

Open index.html in a normal JavaScript-enabled browser to preview the app.
The downloadable HTML contains the full training schedule, set logs, rest timers,
31 form guides and manual footage-review tool. No account is required.

INSTALL ON IPHONE
This is a progressive web app (PWA), NOT a signed iOS .ipa or an App Store app.
1. Extract this ZIP. Keep index.html, sw.js, manifest.webmanifest, icon-192.png,
   and icon-512.png in the same folder.
2. Host that folder on an HTTPS static website you control. No hosting account
   or public deployment has been created by this package. Do not include personal
   logs, photos or recordings in the hosted folder.
3. Open the resulting HTTPS website in Safari on your iPhone.
4. Tap Share > Add to Home Screen; enable Open as Web App if offered, then Add.
   Apple instructions: https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/ios
5. In Setup, pick the first Monday and your tryout date.
The service worker is designed to cache core files after an initial online visit.
A downloaded file preview in iOS Files may not run scripts or support storage.
If so, use the hosted version. Real iOS installation/offline behavior remains untested.

TRAINING
The app uses the previously discussed 10-week schedule, with an eight-week
tryout focus, a week-eight reduction in workload, and two optional follow-on
weeks. Select the actual tryout date to taper the last seven days and skip
supplemental training within two days of tryouts. Readiness, recovery, normal
practice and coach guidance override the preset. Starting status is based on your
reported lack of current knee pain, not a medical clearance. If symptoms return,
stop painful activity and seek a sports clinician or athletic trainer. Do not train
through pain, to failure, or add missed training. Use appropriate supervision.

FORM LIBRARY
23 program exercises and 8 additional volleyball skill/tryout guides are included.
Each has original schematic images, steps, cues, common errors, and links to
external coaching videos, photo instructions or named video-library entries.
The diagrams are deliberately illustrative, not precise joint-angle targets.
The linked source titles/descriptions/relevant text were checked, not complete
video playback. Some exercises use a relevant library link rather than an exact
individual demo. Links require internet and open the original source; no external
videos or photographs have been copied into the app.

SCAN / FORM LAB (BETA)
Choose an existing short video or image from your device, select a movement,
scrub and pause the video, then freeze a frame. Tap Auto pose scan to request
MediaPipe 2D landmarks and approximate knee/hip/elbow angles. This integration
is experimental and downloads browser code (jsDelivr) and model files (Google)
on demand. It needs internet initially and may fail on unsupported browsers.
Use Manual 3-point angle as an offline alternative: tap first endpoint, joint,
then second endpoint on the frozen frame. The manual tool reports the geometric
angle. A pose overlay or angle does not prove safety, identify an injury, detect
ball contact, measure jump height, or establish that a technique is correct.
Have a coach or teammate film with consent. Don't hold a phone during exercise.
The application includes no video-upload endpoint and doesn't persist media.
Third-party model requests and external links have their own privacy terms.
Logs are in browser storage; export backups in Setup before moving devices.

VALIDATION
JavaScript syntax and embedded guide coverage checked. Mobile-sized Chromium
DOM tests using a simulated browser-storage object exercised workout selection,
set marking, timer controls, form guide navigation/filtering, manual 90-degree
angle fixture, readiness toggle, date-aware taper and log serialization. The
preview is visually checked at 390 CSS pixels. A full HTTPS deployment, actual
iOS storage/service-worker operation, camera-roll codecs and automatic model
inference could not be tested in this environment. No accuracy or performance
improvement is guaranteed.
