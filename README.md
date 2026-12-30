# NovaConnect

NovaConnect is a student management platform for students, faculty and administrators. It brings coursework, attendance and communication into a shared workspace.

| Role | Typical workflow |
| --- | --- |
| Student | Review courses, submit assignments, check attendance and ask questions in course forums. |
| Faculty | Share resources, record attendance, grade submissions and provide feedback. |
| Administrator | Manage accounts, review courses and track activity through analytics. |

The Python service supports chat, query classification, resource summaries and text similarity checks. Similarity scores are review aids, not proof of plagiarism.

## Repository map

| Path | Responsibility |
| --- | --- |
| `frontend/src/app/` | Next.js App Router, React components, shared state and protected pages |
| `backend/index.js` | Express and Socket.IO server |
| `backend/routes/` | HTTP endpoints grouped by feature |
| `backend/middleware/` | JWT authentication and role checks |
| `backend/prisma/` | SQLite schema and migration history |
| `backend/scripts/` | Development data and database utilities |
| `ai-service/` | FastAPI endpoints, spaCy and scikit-learn dependencies |
| `docs/` | Standalone GitHub Pages preview with fictional data |
| `docker-compose.yml` | Local multi-service configuration |

## Run locally

Use Node.js 22 LTS, npm and Python 3.10 or 3.11. Run each block in a separate terminal from the repository root. Commands use a POSIX shell.

### 1. API and database

On a fresh checkout, create `backend/.env` and initialize a **new development database** from the Prisma schema. Skip the environment creation command if you already have a configuration.

```sh
cd backend
npm ci
printf 'DATABASE_URL=file:./dev.db\nJWT_SECRET=%s\n' "$(openssl rand -hex 32)" > .env
npx prisma db push
npm run seed:admin
npm start
```

The API listens on port `5000`. The admin seed creates a local test account (`admin@novaconnect.edu` / `admin123`). Never use the test account in a public deployment. Back up existing databases before applying schema changes.

### 2. AI service

```sh
cd ai-service
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
python -m spacy download en_core_web_sm
uvicorn main:app --reload --port 8000
```

Check [service health](http://localhost:8000/health) or browse the [API documentation](http://localhost:8000/docs).

### 3. Web application

```sh
cd frontend
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Next.js proxies the API and AI requests to ports `5000` and `8000`. Set `API_ORIGIN` and `AI_ORIGIN` before building to use other hosts.

## GitHub Pages

Open `docs/index.html` directly to try the role switcher without installing dependencies. To publish it, select **Settings → Pages → Deploy from a branch**, choose a branch containing this version of `docs/`, select **/docs**, and save.

Expected address: https://saiganeshvetrivelan.github.io/NovaConnect/

Pages hosts only the static preview. The full application needs a Next.js host, persistent storage for SQLite and uploads, and running Node.js and Python services. Configure the proxy targets and allowed origins before deploying remotely.

## Development

Run `npm run lint` and `npm run build` from `frontend/` to check the web client. Keep environment files, databases, uploaded documents and generated reports out of commits. For Compose, export a random `JWT_SECRET` before running `docker compose up --build`.

## License

[MIT](LICENSE) © 2026 SAI GANESH S V
