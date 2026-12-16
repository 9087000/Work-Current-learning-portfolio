# Mukul Vasanth S - portfolio (React + Spring Boot on Cloud Run)

```
frontend/   React (Vite). Edit content in frontend/src/data/profile.json
backend/    Spring Boot 3 (Java 21). GET /api/profile, GET /actuator/health, serves the React build
Dockerfile  node build -> maven build -> small JRE image (one container)
```

`profile.json` is the single source of truth: the React app bundles it as a fallback and the
backend serves the same file at `/api/profile`.

## Live site (GitHub Pages)
Pushing to `main` builds the React app and publishes it at https://9087000.github.io/Work-Current-learning-portfolio/
(Settings > Pages > Source must be **GitHub Actions**). On Pages the page uses its bundled profile data; the Spring Boot API runs when deployed to Cloud Run.

## Run locally
```
# terminal 1 - API
cd backend && mvn spring-boot:run
# terminal 2 - React with hot reload (proxies /api to :8080)
cd frontend && npm install && npm run dev
```
Or as one container: `docker build -t portfolio . && docker run -p 8080:8080 portfolio`

## Deploy to Google Cloud Run (manual, 5 commands)
```
gcloud auth login
gcloud config set project YOUR_PROJECT_ID
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com
gcloud run deploy portfolio --source . --region asia-south1 --allow-unauthenticated \
  --memory 512Mi --min-instances 0 --max-instances 2
```
The last command prints your https://portfolio-xxxx.a.run.app URL.

## Deploy automatically from GitHub (CI/CD)
The workflow `.github/workflows/deploy-cloudrun.yml` runs tests then deploys. It is manual-only (Actions tab > Run workflow) until you add the secrets below; then change `on:` to also trigger on push to `main`.
Add these repository secrets (Settings > Secrets and variables > Actions):
- `GCP_PROJECT_ID`
- `GCP_WIF_PROVIDER` - Workload Identity Federation provider resource name
- `GCP_DEPLOY_SA` - deployer service account email
Setup guide: https://github.com/google-github-actions/auth#workload-identity-federation-through-a-service-account

## Cost guard
`--min-instances 0` scales to zero when idle and `--max-instances 2` caps spend. Cloud Run has a monthly
free allowance, but free tiers and regions change: check https://cloud.google.com/run/pricing and set a
billing budget alert in the console before you deploy.
