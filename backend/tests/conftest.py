"""Pytest fixtures for Flask application testing"""

import sys
from pathlib import Path

import pytest
from sqlalchemy import create_engine
from sqlmodel import Session, SQLModel

# Add parent directory to path to import app
sys.path.insert(0, str(Path(__file__).parent.parent))
from database import DATABASE_URL  # pylint: disable=wrong-import-position
from app import app  # pylint: disable=wrong-import-position


@pytest.fixture(scope="session")
def engine():
    """Create database engine for entire test session."""
    # TODO: Add _test suffix to database name for test database
    test_engine = create_engine(DATABASE_URL, echo=False)
    return test_engine


@pytest.fixture(scope="session", autouse=True)
def setup_database(engine):  # pylint: disable=redefined-outer-name
    """Create all tables once at session start, drop at end."""
    # Import models to ensure they're registered with SQLModel.metadata
    import models  # pylint: disable=import-outside-toplevel,unused-import

    # Create all tables
    SQLModel.metadata.create_all(engine)
    yield
    # Drop all tables after tests complete
    SQLModel.metadata.drop_all(engine)


@pytest.fixture(scope="function")
def session(engine):  # pylint: disable=redefined-outer-name
    """Provide isolated database session for each test using nested transactions."""
    connection = engine.connect()
    transaction = connection.begin()
    test_session = Session(bind=connection)

    yield test_session

    # Automatic cleanup via transaction rollback
    test_session.rollback()
    test_session.close()
    transaction.rollback()
    connection.close()


@pytest.fixture()
def app_instance():
    """Create and configure a Flask app instance for testing"""
    app.config.update(
        {
            "TESTING": True,
        }
    )
    yield app


@pytest.fixture()
def client(app_instance):  # pylint: disable=redefined-outer-name
    """Create a test client for making requests"""
    return app_instance.test_client()
