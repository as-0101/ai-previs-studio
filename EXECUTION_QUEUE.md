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
Stage: IMPLEMENT. Research official Three.js camera/curve docs, inspect existing scenes, extract deterministic camera trajectory and lens functions from verified T02/T04, add tests for endpoint, independent channels and projection equivalence. Integrate into a real cloud scene and submit render; preserve existing baselines. Next stage WAIT_RENDER or INSPECT if completed. No paid calls.

## Next
Natural gait via existing licensed animation/IK libraries; ALEX scene blocking from verified Notion scenario and character sheets; remaining original A→B curriculum and Seedance A/B/C. Document tested methods in PREVIS_HANDBOOK.md, SKILL.md, SEEDANCE_CAMERA_PROMPTS.md and RESEARCH.md. Final Seedance validation remains gated by owner authorization.

## Run contract
Perform at least one actual connector operation immediately. A run must produce a commit, inspected evidence, or specific diagnostic with a changed next action. No generic no-progress reports. Pending render is a checkpoint, not a failure. On two identical blockers change route. Preserve existing project goals and constraints. Report only material changes or actionable blockers.
