FROM python:3.15-slim

ENV PYTHONUNBUFFERED=1
ENV UV_NO_DEV=1

COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/

WORKDIR /app

COPY pyproject.toml uv.lock .
RUN uv sync --locked

COPY alembic alembic/
COPY app app/
COPY alembic.ini ./

EXPOSE 8000

CMD uv run alembic upgrade head && \
    uv run uvicorn --host=0.0.0.0 --workers ${UVICORN_WORKERS:-1} app.main:app --no-access-log
