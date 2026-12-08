# 2. Individual RAG app + technical research

## Reader and scope

Docker/Traefik guide for a learner investigating an existing container/proxy setup. Review 1 uses five explicitly fictional lab documents; answers must distinguish these facts from unknown real-server conditions. No running app or hosted URL exists yet.

## Research and decision

[Primary-source research](technical-research.md) · [Vector/graph/keyword comparison, chosen architecture and flow diagram](architecture-plan.md).

The learner adopted the AI-suggested vector-first approach for passage explanations/paraphrases, compared with keyword search, and deferred graph implementation because five short documents do not yet justify a second database. This is an adopted design hypothesis, not a measured result. Graph concepts and a source-supported entity/relationship sketch remain in the research.

## Sources, representation and evaluation

[Five permitted synthetic documents and version/hash manifest](../corpus/manifest.json) · [Actual chunking comparison](chunk-experiment.md) · [Five questions with expected source IDs/sections](evaluation-plan.md) · [Executed Plan checks and limits](plan-checks.md).

Import/reimport/update/removal behavior, source-location metadata, real embeddings, retrieval, bounded generation, citations and five observable acceptance checks are designed in the architecture/evaluation records. Actual database/import/retrieval/generation outputs remain unrun. The fixture corpus is AI-authored, not observed production evidence.

## Hosting and unresolved setup

Proposed FastAPI app and private persistent Qdrant store behind existing hosting; no server changes performed. Embedding/generation models, package versions, provider access, actual host memory/storage and budget are unconfirmed. These are explicit Nov 10/12 workshop questions before committing to a paid stack. Exact versions and a working hosted journey are required for Build, not claimed at Plan. See resource/access limits in the architecture plan.

## Changed / checked / next

- Changed: five source fixtures, comparison and adopted architecture, import/retrieval diagram, graph sketch, expected-evidence queries and five planned acceptance checks.
- Checked: manifest JSON, unique IDs, source paths and hashes; executed heading-aware versus fixed 160-character chunk experiment. AI research and operations are disclosed.
- Next: resolve model access/resource questions at Nov 10/12 workshop, pin compatible versions, implement the real hosted import → retrieval → generation journey by November 24. No paid service selected or spending authorized.

## Contribution and later stages

[Reviewed learner/AI contribution record](https://github.com/BombayV/is373-portfolio/blob/main/docs/learner-decisions.md). AI drafted/researched/authored fixtures and ran Plan checks; learner selected topic and adopted proposed architecture/reason. Release December 3 requires persistence/setup/source/query evidence; Improve December 10 requires real human feedback, meaningful change and retest.

[Requirement sources](review-1-sources.md) · [Portfolio record](https://github.com/BombayV/is373-portfolio/blob/main/docs/project-record.md).

## Review 2 — Build

- Changed: deployed the [hosted guide](https://rag.bombayv.com/) on the existing proxy. The app indexes [five fictional lab documents](../corpus/manifest.json) in private Qdrant, retrieves passages with Jina embeddings, and uses Groq to generate answers with source references.
- Checked: [real import and vector sample](hosted-import.json), [five public HTTPS question traces and answer review](hosted-evaluation.json), [keyword baseline](keyword-baseline.json), and [boundary tests and image-build CI](https://github.com/BombayV/is373-rag-app/actions/runs/42522309984). All five questions returned the expected source IDs in the top five, including the refusal on retry. The small corpus does not establish vector superiority. The public import endpoint returned 404 on retry; the existing proxy route files retained their checksums.
- Next: for Release, verify recovery after a scoped restart, repeat the checks, and expand the evaluation with harder paraphrases and questions that lack evidence. [Draft PR](https://github.com/BombayV/is373-rag-app/pull/1).

## Review 2 — NJIT course planner

On November 29, the learner selected NJIT course planning to replace the fictional lab topic. AI chose a bounded first release covering IT 101, IT 114, IT 120, and IT 202. Earlier research and lab checks above describe the previous version.

[Hosted planner](https://rag.bombayv.com/) · [Catalog source](https://catalog.njit.edu/undergraduate/computing-sciences/information-technology/) · [Import manifest](../corpus/manifest.json) · [Stored chunk and import](njit-import.json) · [Current checks](njit-planner-checks.json).

The sources are short attributed AI paraphrases, with access date and content hashes. Real Jina embeddings store the summaries in a separate Qdrant collection; Groq generates answers from retrieved passages and returns citations. Model, database, and provider choices carry forward from the working app. The system does not have transcripts, live sections, seats, or personal degree audit data. A catalog prerequisite is distinct from a registration eligibility decision.

Changed: corpus, app instructions, source metadata, and examples now address course questions. AI performed the implementation and technical checks. Learner browser observation and interpretation remain pending. Next: learner tries a real course question, checks the citation, and reports what is useful or unclear.

AI checks on November 29 passed all five boundary tests. Three public questions returned supported IT 114 prerequisite and IT 120 topic answers and declined to invent IT 202 seat availability. The public test client initially received a Cloudflare 403 with its default identity; the retry used IS373-Studio/1.0. The catalog is a dated source snapshot.

## Review 3 — checked release

[Hosted planner](https://rag.bombayv.com/) · [Actual release checks](review-3-checks.json) · [Version and setup](review-3-setup.md).

AI restarted the hosted app and Qdrant. The same import signature and collection survived, with 12 points before and after. Repeat terminal import returned unchanged with 12 chunks. Public import, collections, and data paths returned 404; Qdrant had no published port. These establish the observed boundary, with SSH required for operator import.

Public questions exercised IT 202 prerequisites and a question about personal registration and seats. The latter declined to invent an answer. The first retrieved the correct passage but displayed alternatives ambiguously; AI strengthened the instruction to write OR between prerequisite alternatives and retested. Source summaries are dated paraphrases of four catalog descriptions. Citations link to the original catalog, whose course headings support the summaries.

Laptop checks cover Python compilation, unique source IDs, and manifest hashes. CI covers boundary tests and an image build. Hosted traces demonstrate real retrieval/generation and persistence. See evidence for versioned CI results and the corrected answer.

AI performed these operations and drafted this record. The learner previously reported testing the course planner successfully at Review 2. A new learner release interpretation remains pending. Next: inspect an answer and its citation and report whether its limitation is clear.

[CI for release code 1b4bef2](https://github.com/BombayV/is373-rag-app/actions/runs/46350970095) passed boundary tests and image build. The hosted prerequisite retest expresses the options in one sentence joined by “or.”

## Final demo

[Final submission page](https://portfolio.bombayv.com/final.html) · [RAG app article](https://portfolio.bombayv.com/articles/course-planner.html) · [Individual review request](https://github.com/BombayV/is373-rag-app/issues/2).

The final page links both individual articles and the live projects. AI drafted the articles from existing records and actual checks. The learner confirmed on December 7 that no classmate has reviewed either individual project; Jiyeon is working on the group project. Individual peer review remains pending. Existing owner sidebar feedback and AI prerequisite checks remain accurately attributed. Group runtime implementation is still planned.

## Course planner UI update

On December 7 the learner requested an improved interface and graphics representing the app. AI implemented a dark green responsive workspace with four selectable course cards, a catalog-to-passage-to-answer illustration, a source-card empty state, loading/error states, the submitted question, and expandable real retrieved passages. The first passage opens automatically; citations open the original catalog in a separate tab. Scope and provider privacy information remain visible or expandable.

[UI checks](ui-update-checks.json) record an actual hosted IT 202 query and keyboard/mobile checks. This is AI implementation and testing, with classmate review still pending. The illustrations explain the flow and do not display simulated live results.

## Expanded course collection

On December 7, the learner requested more recognizable courses. AI chose to expand the existing IT scope from 4 to 16 courses using the official NJIT IT catalog, rechecked that day. Current courses are IT 101, 114, 120, 201, 202, 220, 230, 240, 265, 266, 270, 302, 340, 342, 490, and 491. Each summary retains credit count, prerequisite logic, applicable restrictions, source date, and a content hash. The course browser filters by code, title, and topics.

[Actual expanded import and stored chunk](expanded-import.json) · [Five actual query traces](expanded-course-checks.json). The import produced 48 chunks. All five public queries retrieved their expected source, including IT 490 prerequisite groups and IT 491 standing/major restrictions. These are AI checks. Earlier 4-course and 12-chunk evidence above is historical. The expanded catalog still does not include live seats, personal academic records, or every NJIT department.
