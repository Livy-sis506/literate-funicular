"""Database configuration and session management."""

import os
from typing import Generator

from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlmodel import Session, SQLModel

# Load environment variables from .env file
load_dotenv()

# Check if running in CI/test environment
TESTING = os.getenv("TESTING", "false").lower() == "true"
LOG_SQL_QUERIES = os.getenv("LOG_SQL_QUERIES", "false").lower() == "true"

# Use SQLite for ci/test environment, PostgreSQL for production/development
if TESTING:
    # Use a file-based SQLite database in /tmp for ephemeral test storage
    # This allows multiple connections to share the same database, i.e. parallel tests
    DATABASE_URL = "sqlite:////tmp/test_cafe_fausse.db"

    from sqlalchemy import event  # pylint: disable=ungrouped-imports

    engine = create_engine(
        DATABASE_URL,
        echo=LOG_SQL_QUERIES,  # Log SQL queries in DEBUG mode
        connect_args={"check_same_thread": False},  # Allow sharing across threads
    )

    # Enable foreign key constraints for SQLite
    @event.listens_for(engine, "connect")
    def enable_sqlite_foreign_keys(dbapi_connection, _connection_record):
        """Enable foreign key constraints for SQLite connections."""
        cursor = dbapi_connection.cursor()
        cursor.execute("PRAGMA foreign_keys=ON")
        cursor.close()

else:
    # Build database URL from environment variables
    POSTGRES_USER = os.getenv("POSTGRES_USER")
    POSTGRES_PASSWORD = os.getenv("POSTGRES_PASSWORD")
    POSTGRES_SERVER = os.getenv("POSTGRES_SERVER")
    POSTGRES_DB = os.getenv("POSTGRES_DB")

    DATABASE_URL = (
        f"postgresql://{POSTGRES_USER}:{POSTGRES_PASSWORD}"
        f"@{POSTGRES_SERVER}/{POSTGRES_DB}"
    )

    # Create database engine with connection pooling
    engine = create_engine(
        DATABASE_URL,
        echo=LOG_SQL_QUERIES,  # Log SQL queries in DEBUG mode
        pool_pre_ping=True,  # Verify connections before using them
        pool_size=5,  # Number of connections to maintain
        max_overflow=10,  # Maximum overflow connections
    )


def create_db_and_tables() -> None:
    """Create all database tables defined in SQLModel models.

    This function is idempotent - it's safe to call multiple times.
    Tables will only be created if they don't already exist.
    """
    SQLModel.metadata.create_all(engine)


def get_session() -> Generator[Session, None, None]:
    """Provide a database session for dependency injection.

    Yields:
        Session: A SQLModel session instance.

    Usage:
        with next(get_session()) as session:
            # Perform database operations
            session.add(customer)
            session.commit()
    """
    with Session(engine) as session:
        yield session
