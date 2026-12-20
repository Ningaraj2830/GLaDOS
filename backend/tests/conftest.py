import os
import pytest
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

# Override the database URL for tests
os.environ["DATABASE_URL"] = "sqlite:///./test_glados.db"

from app.core.config import settings
from app.db.base import Base
from app.db.session import engine as base_engine
from app.db.session import SessionLocal as base_session_local
from app.db.session import get_db
from app.main import app

# Recreate the engine with test settings
engine = create_engine(
    settings.DATABASE_URL,
    connect_args={"check_same_thread": False},
)

TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


def override_get_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()


app.dependency_overrides[get_db] = override_get_db


@pytest.fixture(scope="function", autouse=True)
def setup_database():
    """Recreate all tables before each test for clean isolation."""
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    yield
    Base.metadata.drop_all(bind=engine)


@pytest.fixture(scope="function")
def client():
    from fastapi.testclient import TestClient

    with TestClient(app) as c:
        yield c
