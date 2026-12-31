# Task API with CI/CD

A small REST API (Node.js + Express) that is tested, built and deployed automatically.

## Endpoints
| Method | Path | Description |
|---|---|---|
| GET | `/` | Welcome message |
| GET | `/health` | Health check and live version (commit ID) |
| GET | `/api/tasks` | List tasks |
| POST | `/api/tasks` | Add a task, body: `{"title": "Study"}` |

Tasks are kept in memory, so they reset when the server restarts.

## Chosen tools
- CI/CD platform: GitHub Actions
- Artifact: Docker image, stored in GitHub Container Registry (and as a downloadable file in the run)
- Deployment target: Render (free web service that runs the Docker image)
- Testing: Jest (unit) and Supertest (integration)

## Run locally
```
npm ci
npm test
npm start
```
Then open http://localhost:3000/health

## Pipeline walkthrough
Push to main → Run tests → Build Docker image → Smoke test → Save artifact and push to registry → Deploy to Render → Health check

1. **Trigger:** a push to `main` or `feature/**`, or a manual run.
2. **Test:** installs dependencies and runs all tests. A failure stops the pipeline.
3. **Build:** builds the Docker image, starts it and calls `/health`.
4. **Artifact:** saves the image as a file. On `main`, also pushes it to GitHub Container Registry.
5. **Gate:** deployment runs only on `main`, after test and build pass, and when `RENDER_URL` is set.
6. **Deploy:** calls the Render deploy hook with the exact image of this commit.
7. **Verify:** waits until `/health` reports this commit ID.

`feature/*` branches are tested and built but never deployed.

## How to manually trigger the pipeline
GitHub repository → **Actions** → **CI/CD** → **Run workflow** → choose `main` → **Run workflow**.

## Settings needed for deployment
In **Settings → Secrets and variables → Actions**:
- Secret `RENDER_DEPLOY_HOOK`: the deploy hook URL from Render
- Variable `RENDER_URL`: the public URL of the Render service
