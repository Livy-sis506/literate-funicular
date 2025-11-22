"""Tests for Flask application routes"""


def test_get_root_returns_200(client):
    """Test that GET / returns status code 200"""
    response = client.get("/")
    assert response.status_code == 200


def test_health_endpoint_returns_200_and_ok(client):
    """Test that GET /health returns status code 200 and 'OK'"""
    response = client.get("/health")
    assert response.status_code == 200
    assert response.data == b"OK"
