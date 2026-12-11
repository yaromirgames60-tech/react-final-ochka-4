# ![RealWorld Example App](logo.png)

FastAPI codebase containing real world examples (CRUD, auth, advanced patterns, etc) that adheres to the [RealWorld](https://github.com/gothinkster/realworld-example-apps) spec and API.

## Usage

### PostgreSQL

This project use **PostgreSQL** as main database provider. You can run it easily via `docker-compose up -d`.

Two databases will spin up, one for normal development and one dedicated for integrations tests.

### Run app

```sh
uv sync # install dependencies
uv venv # active virtualenv
cp .env.example .env # access for above container
uv run alembic upgrade head # alembic migration
uv run app/seed.py # fake data with faker
uv run uvicorn app.main:app --reload # run uvicorn
```

And that's all, go to <http://localhost:8000/api> to view the Open API documentation
