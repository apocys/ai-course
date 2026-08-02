# Wave 5 — Governance and capstones (preview only)

This directory is deliberately isolated from routing and production. It contains the bilingual B10, I10 and A10 preview packets only.

- Canonical intentions preserved: B10 **Final project / Projet final**; I10 **Governance and final project / Gouvernance et projet final**; A10 **Practice exam and project / Examen blanc et projet**.
- Inventory: 3 sessions × 2 languages × 5 distinct supports = **30 supports**.
- Support types: course studio, instructor guide, scenario exercises with answer keys, authored quiz, facilitation slides.
- One dependency-free bilingual governance decision lab.
- Evidence claims use adjacent authoritative citations. Operational policies and thresholds are explicitly labelled authored recommendations.
- Generator: `env -u NODE_CHANNEL_FD node fusion-preview/wave-5/generate.js`.
- Gate: `env -u NODE_CHANNEL_FD node --test tests/fusion-wave5-preview.test.js` and `env -u NODE_CHANNEL_FD node scripts/audit-fusion-wave5.js`.

Nothing here is routed, integrated or production-approved.
