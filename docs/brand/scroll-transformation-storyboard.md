# PNIM — Scroll Transformation Storyboard

## Commercial transformation
**We take a kitchen that feels worn, mismatched and frustrating, then reveal the precise level of renewal that makes it feel considered again.**

The kitchen itself is the single continuous character. No abstract particles, no unrelated 3D object.

## Primary concept: `החזית חוזרת`

A full-height sticky kitchen composition evolves over a 4-screen scroll chapter.

| Scroll beat | On-screen state | Message | Interaction |
|---|---|---|---|
| 0% — Before | Uneven cabinet faces, tired brown tone, misaligned gaps, hard overhead light | `לא כל מטבח צריך להחליף.` | Mouse/touch scrub or normal scroll drives progress. |
| 25% — Diagnosis | A measured line sweeps the kitchen; individual layers isolate: body, fronts, hinges, handles, visible panels | `קודם מבינים מה נשאר. ומה צריך להשתנות.` | Click a material layer to expose the decision behind it. |
| 55% — Craft | Old fronts lift away, new material slides into the same carcass; gaps align, handles and light settle | `משנים רק את מה שמייצר את התוצאה.` | Material choice subtly changes the emerging final finish; no price estimate. |
| 82% — After | Finished kitchen takes the full frame; warm under-cabinet light comes on; user can drag a before/after split | `לא מטבח חדש בכל מחיר. מטבח שמרגיש נכון.` | CTA fades in: `בדיקת התאמה למטבח שלכם`. |

## Media / technical choice

**Phase 1 prototype:** Pure HTML/CSS scene + scroll progress via `IntersectionObserver` / requestAnimationFrame. This proves composition, copy, and motion at negligible payload cost.

**Phase 2 production visual:** One art-directed frame-sequence (24–36 WebP/AVIF frames, 1600px desktop and 900px mobile crops) showing the same angle from worn to renewed. No fake 3D handoff is needed; a kitchen is best sold through camera-real material detail.

**Phase 3 after real projects:** Replace conceptual sequence with a real, consent-backed transformation in the same fixed camera position. The interaction stays; only the assets and captions change.

## Constraints

- The concept scene is always labelled `הדמיית קונספט — לא פרויקט שבוצע` until it is replaced by a real project.
- Video does not autoplay. Scroll controls the visual progression; reduced-motion shows a static before/after slider.
- Initial art asset budget: <1.5MB desktop critical path; defer non-critical frames, never use a 3D kitchen model just to look technical.
- Mobile uses a 3-beat shorter story with text positioned below the scene; no pinned scroll trap.

## Page architecture change

The current static hero becomes a short introduction. The scroll chapter becomes the product argument immediately after it. Existing diagnostic selector, method, material section, FAQ and CTA follow the finished outcome.
