# NJIT course planner

Ask about 16 selected IT courses using short AI-written summaries of NJIT’s official 2026–2027 course catalog, accessed December 7, 2026. The course browser filters by code, title, or topic.

[Final article](https://portfolio.bombayv.com/articles/course-planner.html) · [Hosted app](https://rag.bombayv.com/) · [Individual project record](docs/project-record.md#review-2--njit-course-planner) · [Imported sources](corpus/manifest.json)

The first version explains course topics, credits, and listed prerequisite alternatives. Confirm personal eligibility with NJIT advising. Live sections, seats, degree audits, and transcripts are outside the imported collection. Questions go to Jina for embeddings and Groq for answers under the existing provider configuration and daily quota.

Earlier lab-guide evidence is historical. Current planner checks and import evidence are linked from the project record. AI performed the implementation and checks with the learner’s authorization to change topics.

[December 7 actual demo traces](docs/final-demo-checks.json) · [Actual stored IT 202 chunk](docs/final-stored-chunk.json) · [Individual classmate review request](https://github.com/BombayV/is373-rag-app/issues/2). Classmate review is pending.

Current courses: IT 101, 114, 120, 201, 202, 220, 230, 240, 265, 266, 270, 302, 340, 342, 490, and 491. Prerequisite groups and standing/major restrictions are retained in their source summaries.
