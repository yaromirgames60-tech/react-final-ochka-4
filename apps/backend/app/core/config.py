import secrets
from typing import Any

from pydantic import ValidationInfo, field_validator
from pydantic.networks import PostgresDsn
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    DEBUG: bool = False

    API_PREFIX: str = "/api"
    JWT_SECRET_KEY: str = secrets.token_urlsafe(32)
    JWT_EXPIRE: int = 60 * 24 * 8

    DB_HOST: str
    DB_PORT: int
    DB_DATABASE: str
    DB_USERNAME: str
    DB_PASSWORD: str
    DATABASE_URL: PostgresDsn | None = None
    DATABASE_RO_URL: PostgresDsn | None = None

    @field_validator("DATABASE_URL")
    def assemble_db_connection(cls, v: str | None, info: ValidationInfo) -> Any:
        if isinstance(v, str):
            return v

        return PostgresDsn(
            f"""postgresql+psycopg://{info.data["DB_USERNAME"]}:{info.data["DB_PASSWORD"]}@
{info.data["DB_HOST"]}:{info.data["DB_PORT"]}/{info.data["DB_DATABASE"]}"""
        )

    model_config = SettingsConfigDict()


class SettingsReadOnly(BaseSettings):
    DB_HOST: str
    DB_RO_HOST: str
    DB_PORT: int
    DB_DATABASE: str
    DB_USERNAME: str
    DB_PASSWORD: str
    DATABASE_RO_URL: PostgresDsn | None = None

    @field_validator("DATABASE_RO_URL")
    def assemble_db_connection(cls, v: str | None, info: ValidationInfo) -> Any:
        if isinstance(v, str):
            return v

        return PostgresDsn(
            f"""postgresql+psycopg://{info.data["DB_USERNAME"]}:{info.data["DB_PASSWORD"]}@
{info.data["DB_HOST"] or info.data["DB_RO_HOST"]}:{info.data["DB_PORT"]}/{info.data["DB_DATABASE"]}"""
        )

    model_config = SettingsConfigDict(extra="allow")


settings = Settings()
settingsReadOnly = SettingsReadOnly()
