# Course material audit

## Scope

- 30 French sessions
- 120 French Markdown source documents
- 150 French rendered course documents
- 129 English lessons across 9 categories
- 6 bilingual systems-core lessons
- Approximately 376,022 source words inspected

## Gate

- Critical defects: **0**
- Warning records: **17**

## Systems coverage

| Level | Tokenizer | CPU vs GPU | Quantization | KV cache |
|---|---|---|---|---|
| beginner | taught | taught | taught | taught |
| intermediate | taught | taught | taught | taught |
| advanced | taught | taught | taught | taught |

Every English category also has an explicit systems-relevance record for all four topics in `english/systems-map.js`. “Reinforced” means the category links to the shared core with a category-specific reason; content is not duplicated.

## Fixed in this iteration

- Replaced the ignored deployment-only server with a tracked bilingual server ready for exact-revision deployment.
- Added FR/EN navigation and a complete 129-lesson English edition.
- Added progressive bilingual systems lessons for beginner, intermediate, and advanced learners.
- Removed raw Markdown markers from generated quiz headings at the generator.
- Added mobile-safe layouts for landing pages, tables, code, category maps, and systems lessons.
- Preserved all legacy French lesson URLs.

## Open review warnings

- volatile-model-reference: 12 file/records
- unsupported-absolute-claim: 5 file/records

The warning boundary is deliberate: model IDs, prices, context limits, benchmark numbers, and career claims age quickly. They are not silently accepted as evergreen facts. Exact claims require a source date and provider/benchmark link before being promoted from warning to verified curriculum.

## Proof files

- Machine-readable findings: `reports/course-audit.json`
- Quality tests: `tests/course-quality.test.js`, `tests/server.test.js`
- Systems source: `curriculum/systems-core/{fr,en}/`
- Category matrix: `english/systems-map.js`
