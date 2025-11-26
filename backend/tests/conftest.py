"""Pytest fixtures for Flask application testing"""

import os
import sys
from pathlib import Path

import pytest
from sqlalchemy import delete
from sqlmodel import Session, SQLModel

# Add parent directory to path to import app
sys.path.insert(0, str(Path(__file__).parent.parent.parent))
from backend.database import (
    DATABASE_URL,
    engine,
)  # pylint: disable=wrong-import-position
from backend.app import app  # pylint: disable=wrong-import-position


@pytest.fixture(scope="session")
def test_engine():
    """Use the shared database engine from database.py."""
    # Use the same engine instance that the Flask app uses
    # This ensures SQLite databases are shared between app and tests
    return engine


@pytest.fixture(scope="session", autouse=True)
def setup_database(test_engine):  # pylint: disable=redefined-outer-name
    """Create all tables once at session start, drop at end."""
    # Import models to ensure they're registered with SQLModel.metadata
    import backend.models  # pylint: disable=import-outside-toplevel,unused-import

    # Create all tables
    SQLModel.metadata.create_all(test_engine)
    yield
    # Drop all tables after tests complete
    SQLModel.metadata.drop_all(test_engine)

    # Clean up SQLite test database file if it exists
    if DATABASE_URL.startswith("sqlite:///"):
        db_path = DATABASE_URL.replace("sqlite:///", "")
        if os.path.exists(db_path):
            os.remove(db_path)


@pytest.fixture(scope="function")
def session(test_engine):  # pylint: disable=redefined-outer-name
    """Provide isolated database session for each test."""
    with Session(test_engine) as test_session:
        yield test_session
        # Clean up: delete all data from tables after each test
        # This approach works better with SQLite than nested transactions
        test_session.rollback()

    # Delete all data to ensure test isolation
    with Session(test_engine) as cleanup_session:
        # Import models to get all tables
        import backend.models  # pylint: disable=import-outside-toplevel,unused-import

        for table in reversed(SQLModel.metadata.sorted_tables):
            cleanup_session.execute(delete(table))
        cleanup_session.commit()


@pytest.fixture()
def app_instance():
    """Create and configure a Flask app instance for testing"""
    app.config.update(
        {
            "TESTING": True,
            "WTF_CSRF_ENABLED": False,  # Disable CSRF for testing
        }
    )
    yield app


@pytest.fixture()
def client(app_instance):  # pylint: disable=redefined-outer-name
    """Create a test client for making requests"""
    return app_instance.test_client()
