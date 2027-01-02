# Team Guide (start here)

Follow the steps in order. Commands are for Windows **Command Prompt**. Type one line, press Enter, wait, then type the next.

## Words you will see
- **Repository (repo):** our project folder, stored on GitHub.
- **Clone:** download the project to your laptop.
- **Branch:** your own copy of the work, so you don't disturb others.
- **Commit:** save a checkpoint. **Push:** upload it. **Pull:** download updates.
- **Pull request (PR):** asking to add your work to the main project.

**Do not fork. Just clone.** You will be added to our repo directly.

## Who works where
| Module | Branch | Member |
|---|---|---|
| 1 Admission and Academics | module-1-admission | ______ |
| 2 Career and Resume | module-2-career | ______ |
| 3 Mock Interview | module-3-interview | ______ |
| 4 Portfolio and Placement | module-4-placement | ______ |

## Part A: One-time setup

### 1. Install
- Git
- Python
- Node.js
- A code editor (VS Code or Antigravity)

Check the versions needed in `README.md` on our GitHub page. While installing Python, tick **Add Python to PATH**. Then check:
```
git --version
python --version
node --version
npm --version
```

### 2. Join the repo
Make a GitHub account, send your username to the team lead, and accept the invitation email.

Tell Git who you are:
```
git config --global user.name "Your Name"
git config --global user.email "your-github-email@example.com"
```

### 3. Download the project
On the GitHub page click **Code**, copy the HTTPS link, then:
```
git clone PASTE-LINK-HERE
cd Main-project
```
If the folder has a different name, use that name after `cd`. A GitHub sign-in window may appear.

### 4. Go to your branch
Use your own branch name (example: Module 2):
```
git switch module-2-career
git branch
```
The `*` shows where you are. It must be your module branch, never `main`.

### 5. Get the database key
The team lead will send you the database link (the `DATABASE_URL` value) privately. You do **not** need to create a database.

We all share this one database, so anything you change or delete affects everyone. Use fake data only.

### 6. Create the secret settings file
```
copy .env.example .env
notepad .env
```
Paste the link from the team lead after `DATABASE_URL=`, exactly as sent. If `.env` lists other names, fill them as `README.md` says. Save.

**Never send `.env` to anyone, upload it, or paste it into an AI chat.**

### 7. Install the project's packages
```
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
cd frontend
npm install
cd ..
```

### 8. Database tables
The team lead creates the shared tables, so **do not run `migrate` now**.

## Part B: Running the website
Open **two** Command Prompt windows in the project folder.

Window 1:
```
venv\Scripts\activate
cd backend
python manage.py runserver
```
Window 2:
```
cd frontend
npm run dev
```
Open the address Window 2 shows (usually http://localhost:5173). Keep both windows open. Press `Ctrl + C` to stop.

## Part C: Daily work

### Before you start
```
git switch YOUR-BRANCH
git pull
git fetch origin
git merge origin/main
```
If a text editor opens asking for a message, type `:q` and press Enter (or close the window if it's Notepad).

If packages or database files changed, run again:
```
venv\Scripts\activate
pip install -r requirements.txt
cd frontend
npm install
cd ..
```

### If your work adds or changes tables
Tell the team lead and wait for a yes **before** running `python manage.py makemigrations` or `migrate`. Only one person does this at a time. Never delete or rename existing tables or columns.

### While working
Read `docs/shared/` and your phase file in `docs/module-X/`. Start with `phase-1.md`.

If you use Antigravity, paste this (change the numbers):
```
Read docs/shared/ and docs/module-2/phase-1.md. Do Phase 1 only.
Change only Module 2 files. Ask before changing shared files.
Show me the plan and wait for my approval. Do not commit, push or merge.
```
Read the plan before saying yes. Test the result yourself.

### Save and upload (do this every day)
```
git status
git add .
git status
git commit -m "Short note about what you did"
git push
```
Look at the list from `git status`. If you see `.env`, `venv` or `node_modules`, **stop** and ask the team lead.

## Part D: When you finish a phase
1. Get the latest main work:
```
git fetch origin
git merge origin/main
```
2. Run the tests and try your pages:
```
venv\Scripts\activate
cd backend
python manage.py test
cd ..
cd frontend
npm run build
cd ..
```
3. Update `progress.md` in your module folder.
4. Save and upload (Part C).
5. On GitHub: **Pull requests > New pull request**. Set **base: main** and **compare: your branch**. Write what you did and click **Create pull request**.
6. Ask a teammate to check it. Merge only after approval, and after checks pass if checks are shown.
7. Tell the group, so everyone can run `git fetch origin` and `git merge origin/main`.
8. Keep using the same branch for the next phase. **Do not delete it.**

## Part E: Rules
- Never work or push directly on `main`.
- Change only your module's files.
- Ask the group before changing shared files or adding packages.
- Never change old files inside any `migrations` folder.
- Use fake student data only. No real certificates or ID documents.
- Never use `git push --force` or `git reset --hard`.

## Part F: If something goes wrong
| Problem | What to do |
|---|---|
| "python is not recognized" | Reinstall Python and tick Add to PATH |
| "No module named ..." | Run `venv\Scripts\activate`, then `pip install -r requirements.txt` |
| Database or password error | Check `DATABASE_URL` in `.env` |
| Can't switch branch | Commit your work first |
| "CONFLICT" after merge | Don't guess. Send a screenshot to the team lead |
| Anything else | Send the full error message, with passwords hidden |