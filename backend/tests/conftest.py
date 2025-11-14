"""Pytest fixtures for Flask application testing"""

import sys
from pathlib import Path

import pytest

# Add parent directory to path to import app
sys.path.insert(0, str(Path(__file__).parent.parent))
from app import app  # pylint: disable=wrong-import-position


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
