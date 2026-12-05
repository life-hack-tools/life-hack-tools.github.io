# Aske web deletion client activation

## Scope and provenance

This change adds only the browser-public Firebase Web App fields, the registered reCAPTCHA Enterprise site key, and the deployed `submitDeletionCode` HTTPS endpoint. Item 41 approval `e1510` authorizes publishing these client values. The values were rendered from the pre-existing ignored, mode-0600 handoff file by `scripts/render-aske-web-config.mjs`; the renderer accepts only the six approved keys and enforces the project, auth domain, HTTPS host, region, and endpoint path. No service credential, private key, Firebase management token, App Check debug token, test value, emulator setting, or user data is part of the artifact.

## Read-only checks completed before this PR

- The Firebase Management API Web App config was read back successfully and matched the approved local browser config. The registered reCAPTCHA Enterprise App Check site key was read from the Firebase App Check API and matched the same Web App ID; Firebase app listing identifies that ID as the Web app.
- Cloud Functions metadata read back all 12 functions ACTIVE in `asia-northeast1`. The deployed `submitDeletionCode` URL matched the approved endpoint and the expected HTTPS/project/region/function-path contract. This URL is included only in the browser client artifact.
- The App Check registration is scoped to the Aske Web App and uses the approved reCAPTCHA Enterprise provider. Aske PR #186 enforces App Check for the deletion HTTPS endpoint and deletion callables. No service-wide enforcement setting was changed.
- The generated artifact contains only the six approved browser-public fields, has no emulator overrides, and remains mode `0600` in this checkout. `node scripts/render-aske-web-config.mjs config/aske/web-delete.source.json /private/tmp/claude-501/aske-client-config-check.js` can reproduce an isolated artifact; the renderer reports validation only and does not print values.

## Publication behavior and post-merge readback

The repository uses GitHub Pages Legacy publishing from `main:/`; merging this PR to `main` automatically publishes the committed client artifact. No workflow, Firebase, or service configuration is changed by this PR. The coordinator performs the merge and thereby authorizes that Pages publication.

After the Pages build completes, perform read-only GET checks for the config resource and all three deletion-page paths at the approved site origin. Confirm successful status, that the config script is syntactically valid and contains exactly the six allowed keys, that the endpoint has the approved HTTPS/region/path shape, and that each page loads the config before the Firebase SDK scripts. Keep response bodies and client values out of terminal output, screenshots, CI logs, and issue/PR comments. Do not POST to the endpoint, request an email link, create an Auth user, or delete an account as part of the publication readback.

For a real service QA, use only the separately approved dedicated dummy account with an already linked recovery email. Verify real browser App Check attestation, allowed Auth domain, and exact-origin CORS before any separately authorized email send or deletion; the current PR contains no live-service test.

## Rollback

If the published config is incomplete or mismatched, revert this activation commit in a follow-up PR. Merging the revert automatically republishes `main:/` without `config/aske/web-delete.js`; the page then fails closed and does not initialize Auth/App Check or submit requests. After the Pages rebuild, use read-only GET checks to verify the file is absent and the three deletion pages no longer enable submission. Do not edit `main` directly or attempt a production Firebase change as rollback.
