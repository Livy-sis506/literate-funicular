"""Tests for Flask application routes"""


def test_get_root_returns_200(client):
    """Test that GET / returns status code 200"""
    response = client.get("/")
    assert response.status_code == 200
