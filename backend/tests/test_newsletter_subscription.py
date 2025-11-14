"""Tests for API routes"""

import json
from unittest.mock import MagicMock, patch

from email_validator import EmailNotValidError
from sqlmodel import select

from models import Customer


def mock_validate_email_success(mock_validate_email, email):
    """Helper function to mock validate_email for success scenarios without DNS check"""
    mock_email_result = MagicMock()
    mock_email_result.email = email
    mock_email_result.normalized = (
        email  # Set normalized attribute for code that uses it
    )
    mock_validate_email.return_value = mock_email_result


def mock_validate_email_error(mock_validate_email, error_message):
    """Helper function to mock validate_email to raise EmailNotValidError"""
    mock_validate_email.side_effect = EmailNotValidError(error_message)


@patch("api.validate_email")
def test_newsletter_subscribe_valid_email_success(mock_validate_email, client):
    """Test newsletter subscription with valid email returns success"""
    mock_validate_email_success(mock_validate_email, "test@example.com")

    response = client.post(
        "/api/newsletter/subscribe",
        data=json.dumps({"email": "test@example.com"}),
        content_type="application/json",
    )
    assert response.status_code == 201
    data = json.loads(response.data)
    assert data["success"] is True
    assert "message" in data


@patch("api.validate_email")
def test_newsletter_subscribe_valid_email_customer_record_created(
    mock_validate_email, client, session
):
    """Test newsletter subscription creates customer record"""
    mock_validate_email_success(mock_validate_email, "newcustomer@example.com")

    response = client.post(
        "/api/newsletter/subscribe",
        data=json.dumps({"email": "newcustomer@example.com"}),
        content_type="application/json",
    )
    assert response.status_code == 201
    data = json.loads(response.data)
    assert data["success"] is True

    # Check that customer record was created in database
    statement = select(Customer).where(Customer.email == "newcustomer@example.com")
    customer = session.exec(statement).first()
    assert customer is not None
    # Verify customer email matches submitted email
    assert customer.email == "newcustomer@example.com"
    # Verify newsletter_signup field is set to True
    assert customer.newsletter_signup is True


@patch("api.validate_email")
def test_newsletter_subscribe_valid_email_customer_record_updated_subscribed(
    mock_validate_email, client, session
):
    """Test newsletter subscription updates existing customer record (subscribed)"""
    mock_validate_email_success(mock_validate_email, "existing@example.com")

    # First subscription
    client.post(
        "/api/newsletter/subscribe",
        data=json.dumps({"email": "existing@example.com"}),
        content_type="application/json",
    )
    # Second subscription (should update)
    response = client.post(
        "/api/newsletter/subscribe",
        data=json.dumps({"email": "existing@example.com"}),
        content_type="application/json",
    )
    assert response.status_code == 201
    data = json.loads(response.data)
    assert data["success"] is True

    # Check that customer record was updated (not duplicated)
    statement = select(Customer).where(Customer.email == "existing@example.com")
    customers = session.exec(statement).all()
    assert len(customers) == 1  # Should only be one customer record
    customer = customers[0]
    # Verify newsletter_signup field is set to True
    assert customer.newsletter_signup is True


def test_newsletter_subscribe_invalid_email_failure(client):
    """Test newsletter subscription with invalid email returns failure"""
    response = client.post(
        "/api/newsletter/subscribe",
        data=json.dumps({"email": "invalid-email"}),
        content_type="application/json",
    )
    assert response.status_code == 400
    data = json.loads(response.data)
    assert data["success"] is False
    assert data["message"] == "An email address must have an @-sign."


def test_newsletter_subscribe_empty_email_failure(client):
    """Test newsletter subscription with empty email returns failure"""
    response = client.post(
        "/api/newsletter/subscribe",
        data=json.dumps({"email": ""}),
        content_type="application/json",
    )
    assert response.status_code == 400
    data = json.loads(response.data)
    assert data["success"] is False
    assert data["message"] == "An email address must have an @-sign."


def test_newsletter_subscribe_missing_email_failure(client):
    """Test newsletter subscription without email field returns failure"""
    response = client.post(
        "/api/newsletter/subscribe",
        data=json.dumps({}),
        content_type="application/json",
    )
    assert response.status_code == 400
    data = json.loads(response.data)
    assert data["success"] is False
    assert data["message"] == "Email is required"


@patch("api.validate_email")
def test_newsletter_subscribe_validate_email_error(mock_validate_email, client):
    """Test newsletter subscription when validate_email raises EmailNotValidError"""
    error_message = "The email address is not valid."
    mock_validate_email_error(mock_validate_email, error_message)

    response = client.post(
        "/api/newsletter/subscribe",
        data=json.dumps({"email": "test@example.com"}),
        content_type="application/json",
    )
    assert response.status_code == 400
    data = json.loads(response.data)
    assert data["success"] is False
    assert data["message"] == error_message
