# Deployment & Release Guide

This project deploys from `main` to **Render** as a single Python web service: Django serves the API, `/health/` health check, Django Admin, and the built React (Vite) SPA via WhiteNoise and Gunicorn.

---

## 1. Manual Setup in Render

1. Push `render.yaml` and `build.sh` to `main` on GitHub.
2. In the **Render Dashboard**, click **New + → Blueprint** (or **Web Service**), connect your GitHub repository, and select the `main` branch.
3. Confirm the service settings match `render.yaml`:
   - **Branch**: `main`
   - **Auto-Deploy**: `After checks pass` (`autoDeployTrigger: checksPass`)
   - **Build Command**: `./build.sh`
   - **Start Command**: `gunicorn --chdir backend config.wsgi:application`
   - **Health Check Path**: `/health/`
4. Set the following **Environment Variables** manually in Render (never commit real values):

| Variable | Value / Where to get it |
|---|---|
| `DJANGO_DEBUG` | `False` |
| `DJANGO_SECRET_KEY` | Generate a long random secret (`python -c "import secrets; print(secrets.token_urlsafe(50))"`) |
| `DATABASE_URL` | Supabase Dashboard → **Connect** → **Session pooler** (port `5432`) |
| `DJANGO_ALLOWED_HOSTS` | `<your-service>.onrender.com` (comma-separated if custom domain added) |
| `CSRF_TRUSTED_ORIGINS` | `https://<your-service>.onrender.com` |
| `CORS_ALLOWED_ORIGINS` | `https://<your-service>.onrender.com` |

> **Note:** Render's `build.sh` must stay executable (`chmod +x build.sh` / LF line endings). On Windows, ensure Git does not convert `build.sh` to CRLF before committing (`git update-index --chmod=+x build.sh`).

---

## 2. Manual Setup in GitHub (Branch Protection)

In **GitHub Repository → Settings → Branches → Add branch protection rule** for `main`:

1. **Require a pull request before merging**: Enabled.
   - **Require approvals**: `1` (team lead or peer review).
2. **Require status checks to pass before merging**: Enabled.
   - Select the GitHub Actions check **`test-and-build`** (from `.github/workflows/ci.yml`).
   - Enable **Require branches to be up to date before merging**.
3. **Do not allow bypassing** (recommended) and **Restrict force pushes / deletions** on `main`.

### Team Rules for `main`
- **Pull requests only**: Never push directly to `main`.
- **One approval**: Every PR into `main` requires at least 1 review approval.
- **Checks pass**: CI (`makemigrations --check`, temporary PostgreSQL `migrate`, backend tests, and frontend build) must pass before merging.
- **Never edit merged migrations**: Once a migration file is merged into `main`, never edit or delete it—create a new migration instead.
- **CI never touches Supabase**: GitHub Actions uses an ephemeral `postgres:16` container for migration checks and local SQLite for unit tests.

---

## 3. How to Roll Back

### Option A: Roll back in Render (fastest for live outages)
1. Open the **Render Dashboard → `placement-platform` → Events / Deploys**.
2. Find the last known-good deploy and click **Rollback to this deploy**.
3. Render immediately re-activates the previous build image. *(Note: if the bad release included an irreversible database migration, also verify Supabase schema compatibility.)*

### Option B: Revert on GitHub (`main`)
1. Open the merged Pull Request on GitHub and click **Revert** (or locally create a revert PR: `git revert -m 1 <merge_commit_sha>`).
2. Get 1 approval, wait for `test-and-build` CI checks to pass, and merge the revert PR into `main`.
3. Render will automatically deploy the reverted `main` branch once checks pass.
