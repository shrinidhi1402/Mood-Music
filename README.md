# Mood Music

Mood Music is a simple Express + MongoDB app for mood-based song picks, favorites, and custom song storage.

## GitHub-ready setup

Everything needed to run the project is already in the repository:

- `Dockerfile` and `docker-compose.yml` for a one-command start on a fresh machine
- `.env.example` for local development
- `.gitignore` to keep `node_modules/` and local environment files out of GitHub
- `package-lock.json` so dependency versions stay consistent across devices

If you fork this repo on another computer, you can start it immediately with Docker or use the local setup below.

## Quick start with Docker

This is the easiest way to run the project on any system after cloning or forking it from GitHub.

```bash
git clone <your-repo-url>
cd Mood-Music
docker compose up --build
```

Then open `http://localhost:8000`.

Database viewer:

```bash
http://localhost:8000/db-viewer
```

You can also use:

```bash
npm run docker:up
```

To stop it:

```bash
docker compose down
```

Or:

```bash
npm run docker:down
```

To stop it and also remove the MongoDB data volume:

```bash
docker compose down -v
```

Or:

```bash
npm run docker:reset
```

## Local run without Docker

Requirements:

- Node.js 22+
- MongoDB running locally on `mongodb://localhost:27017`

Setup:

```bash
cp .env.example .env
npm install
npm start
```

Then open `http://localhost:8000`.

Fresh-clone command sequence:

```bash
git clone <your-repo-url>
cd Mood-Music
cp .env.example .env
npm install
npm start
```

## Environment variables

The app reads these values from `.env` automatically:

```env
PORT=8000
MONGODB_URI=mongodb://localhost:27017
MONGODB_DB_NAME=moodmusic
```

## Seed sample songs

If you want starter songs in MongoDB:

```bash
npm run seed:songs
```

If you are using Docker, run:

```bash
docker compose exec app npm run seed:songs
```

The app also auto-seeds the demo Hindi and English songs on startup without deleting user-added songs.

## GitHub-ready notes

- `node_modules/` is ignored, so dependencies will not be pushed.
- `.env` is ignored, so your local settings stay private.
- The repo includes `Dockerfile` and `docker-compose.yml`, so a forked copy can be started with one command.
- MongoDB data is stored in the Docker volume, so custom songs stay saved until the user deletes them.
