"""
database/connection.py — Async SQLAlchemy engine and session factory.

Default:     SQLite (aiosqlite) — zero-config local dev.
Production:  PostgreSQL (asyncpg) — set DATABASE_URL in env.
"""

import os
from dotenv import load_dotenv

from sqlalchemy.ext.asyncio import (
    create_async_engine,
    AsyncSession,
    async_sessionmaker,
)
from sqlalchemy.orm import DeclarativeBase

load_dotenv()

_raw_db_url: str = os.getenv(
    "DATABASE_URL",
    "sqlite+aiosqlite:///./argus.db",
)
# Normalize Render/Heroku-style Postgres URLs for SQLAlchemy asyncpg.
if _raw_db_url.startswith("postgres://"):
    DATABASE_URL = _raw_db_url.replace("postgres://", "postgresql+asyncpg://", 1)
elif _raw_db_url.startswith("postgresql://"):
    DATABASE_URL = _raw_db_url.replace("postgresql://", "postgresql+asyncpg://", 1)
else:
    DATABASE_URL = _raw_db_url

engine = create_async_engine(DATABASE_URL, echo=False, future=True)

AsyncSessionLocal = async_sessionmaker(
    engine,
    class_=AsyncSession,
    expire_on_commit=False,
)


class Base(DeclarativeBase):
    pass


async def init_db() -> None:
    """Create all ORM tables on startup (idempotent)."""
    from models import db_models  # noqa: F401 — imported for side-effect
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)


async def get_db():
    """FastAPI dependency: yields an async DB session, always closed after use."""
    async with AsyncSessionLocal() as session:
        yield session
