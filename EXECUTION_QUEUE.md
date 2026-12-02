# OWNER OVERRIDE — ACTIVE T06
Stage: IMPLEMENT. Deliver the 30-second continuous chase MP4 first. T05 regression is deferred, not a prerequisite. Implement camera directly in scene if necessary. Do not spend another cycle solely on CI registration; use an independent cloud render route if needed. No local owner PC or paid resources. Deliver actual playable video and inspect frames before acceptance.

# Execution queue — 2026-12-02
Read START_HERE.md for historical evidence. This queue governs execution, not the final goal.
One stage per wake-up: IMPLEMENT → WAIT_RENDER → INSPECT → FIX or DOCUMENT → NEXT. Never require all stages in one run. Persist stage, commit SHA, run ID, artifact ID and next action. A green CI is not visual acceptance. If a connector fails, record exact operation/error and try a legitimate alternative; never invent results. No merge main, local PC, paid resources or paid Seedance.

## Completed: T02 framing
PASS framing only: run 46624923358, artifact 15473363877, 120 frames, max absolute NDC 0.518446, six PNGs visually inspected. Partial occlusion remains (49 overlapping projected rectangles); document separately. No continuous playback acceptance.

## Completed: T03 full focus curve
PASS transfer and holds; both-soft interval is a limitation. Run 46624923358 artifact 15473363877, all 120 PNGs measured per variant, six visually inspected, MP4 metadata verified. See handbook.

## Completed: T04 matched dolly vs FOV zoom
PASS sampled visual comparison and foreground matching; run 46901940986 artifact 15615029377. Six PNGs viewed, 120 matched foreground heights differ by at most 1px; background end masked heights 74 vs 104px. Both MP4 metadata verified. See handbook for thresholds and limitations.

## Active: T05 reusable camera module
Stage: WAIT_RENDER. Implementation commit 6c524a57ad6469536ea7f5c7a650b5ad6032292f; No run returned for implementation SHA or queue head by fetch_commit_workflow_runs (empty arrays). Branch run listing latest 46927104857 is three commits behind implementation, artifact 15632056810 is not T05 evidence. PR #1 open. Triggered fresh regression via tests/render.mjs diagnostic commit 151b7c8548fe23cd30575ebda32c0814bf24a138; query this SHA and branch run list next cycle, then inspect artifact only if correct revision. If still absent, inspect Actions trigger permissions and use supported manual dispatch route if available. Added scenes/lib/camera-rig.mjs, camera-rig-test.html, deterministic channel/endpoint and projection equivalence assertions in tests/render.mjs; original five render variants preserved, two regression variants added. Official sources checked 2026-12-02: https://threejs.org/docs/pages/PerspectiveCamera.html (vertical FOV and updateProjectionMatrix), https://threejs.org/docs/pages/Curve.html (arc-length sampling; not yet implemented). Next inspect rig-dolly/rig-zoom PNGs and compare pixel masks and report against original dolly/zoom, verify MP4 metadata; orbit helper numeric tests only, roll not visually validated. No paid calls.

## Owner priority: T06 — continuous 30-second chase camera exam
Immediately after T05 acceptance or documented blocker, prioritize this independent test over isolated gait research. Deliver clean 30-second MP4 (24 fps, 720 frames), recognizable bull, helicopter, ALEX hanging vertically from skid with hand contact and gaze tracking bull, terrain and lighting. Independent smooth changing trajectories and speeds for bull/helicopter; camera must not merely orbit. Continuous shot: 0–5 lateral establishing tracking; 5–10 accelerate toward ALEX side of helicopter, reveal bull below; 10–15 descend and overtake bull, face it while tracking backward at safe distance; 15–20 move laterally and rise, shift aim/focus to helicopter; 20–25 approach ALEX from front quarter, show her relationship to bull; 25–30 climb and pull back to wide chase. Use continuous interpolated camera position, aim, FOV and focus channels; avoid collision, clipping, abrupt orientation changes, excessive roll and occlusion. Simplified recognizable geometry and plausible gait/rotor sufficient; no dependency on approved film timing or paid Seedance. Render in existing cloud CI, download and visually inspect representative frames and MP4 where supported; report limitations explicitly. Provide owner playable MP4, not merely code or CI status. This is a practical camera exam, not a replacement for final A→B curriculum.

## Next
Natural gait via existing licensed animation/IK libraries; ALEX scene blocking from verified Notion scenario and character sheets; remaining original A→B curriculum and Seedance A/B/C. Document tested methods in PREVIS_HANDBOOK.md, SKILL.md, SEEDANCE_CAMERA_PROMPTS.md and RESEARCH.md. Final Seedance validation remains gated by owner authorization.

## Run contract
Perform at least one actual connector operation immediately. A run must produce a commit, inspected evidence, or specific diagnostic with a changed next action. No generic no-progress reports. Pending render is a checkpoint, not a failure. On two identical blockers change route. Preserve existing project goals and constraints. Report only material changes or actionable blockers.
