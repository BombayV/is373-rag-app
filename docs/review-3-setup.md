# Review 3 setup and version

The NJIT planner uses the existing FastAPI app, Qdrant persistent storage, Jina embeddings, and Groq generation. The corpus contains four attributed summaries of the NJIT 2026–2027 IT catalog, accessed November 29. The manifest records their hashes and original link.

## Run on an already prepared hosting environment

Use the `codex/review-2-build` branch. The existing server supplies Docker Compose, the `traefik-proxy` network, and an HTTPS route to `is373-rag:8000`. This setup assumes that prepared baseline. The app and database have persistent named volumes in compose.yaml.

1. Clone the repository over SSH and check out `codex/review-2-build`. Review the commit and `requirements.txt`, `Dockerfile`, and `compose.yaml`.
2. If no `.env` exists, run `python3 scripts/configure_secrets.py` privately in an interactive server terminal to enter existing Jina/Groq credentials. Existing settings stay private. Provider access and quota must be available.
3. Run `docker compose build web`, then `docker compose up -d qdrant`.
4. Run `docker compose run --rm --no-deps web python app.py import`. The importer validates source hashes and builds a separate collection before switching the saved import record. An identical repeat returns `unchanged`.
5. Run `docker compose up -d --no-deps web`, check `/health`, and ask a source-supported question through the public HTTPS app.

## Check and recover

Run `python3 -m unittest discover -s tests -v` in an environment with requirements installed. This is the same boundary suite used by CI. The runtime image excludes tests. For server execution, mount the repository's tests directory read-only into `/app/tests` in a one-off Compose run.

Restart only `web` and `qdrant` with `docker compose restart qdrant web`. Once both are ready, inspect the saved import metadata and point count, then repeat a public query. Retain volumes. The public app exposes no import endpoint or database administration route. An authorized server operator runs import through SSH.

[Release evidence](review-3-checks.json) distinguishes laptop, CI, server, and public-hosted results. Historical lab traces describe an earlier topic. The current source scope excludes live seats, transcripts, and individualized eligibility.
