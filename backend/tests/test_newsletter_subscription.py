"""Tests for API routes"""

import json
from unittest.mock import MagicMock, patch

from email_validator import EmailNotValidError
from sqlmodel import select

from backend.models import Customer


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


def assert_customer_not_exists(session, email):
    """Helper function to verify no customer record exists with the given email"""
    statement = select(Customer).where(Customer.email == email)
    customer = session.exec(statement).first()
    assert customer is None


@patch("backend.api.validate_email")
def test_new_customer_subscribes_successfully(mock_validate_email, client):
    """Test that a new customer can successfully subscribe to the newsletter"""
    mock_validate_email_success(mock_validate_email, "test@example.com")

    response = client.post(
        "/api/customers/",
        data=json.dumps({"email": "test@example.com"}),
        content_type="application/json",
    )
    assert response.status_code == 201
    data = json.loads(response.data)
    assert data["success"] is True
    assert "message" in data


@patch("backend.api.validate_email")
def test_new_customer_creates_database_record(mock_validate_email, client, session):
    """Test that subscribing creates a new customer record in the database"""
    mock_validate_email_success(mock_validate_email, "newcustomer@example.com")

    response = client.post(
        "/api/customers/",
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


@patch("backend.api.validate_email")
def test_existing_customer_subscribes_to_newsletter(
    mock_validate_email, client, session
):
    """Test that an existing customer can subscribe without creating duplicate records"""
    mock_validate_email_success(mock_validate_email, "existing@example.com")

    # Create a customer record
    new_customer = Customer(
        email="existing@example.com",
        newsletter_signup=False,
    )
    session.add(new_customer)
    session.commit()

    # Verify customer record was created with newsletter_signup=False
    statement = select(Customer).where(Customer.email == "existing@example.com")
    customer = session.exec(statement).first()
    assert customer is not None
    assert customer.newsletter_signup is False

    response = client.post(
        "/api/customers/",
        data=json.dumps({"email": "existing@example.com"}),
        content_type="application/json",
    )
    assert response.status_code == 200
    data = json.loads(response.data)
    assert data["success"] is True

    # Verify newsletter_signup was updated to True
    session.expire(customer)  # Refresh the customer from database
    customer = session.exec(statement).first()
    assert customer.newsletter_signup is True


def test_invalid_email_format_rejected(client, session):
    """Test that email with invalid format is rejected"""
    response = client.post(
        "/api/customers/",
        data=json.dumps({"email": "invalid-email"}),
        content_type="application/json",
    )
    assert response.status_code == 400
    data = json.loads(response.data)
    assert data["success"] is False
    assert data["message"] == "An email address must have an @-sign."

    assert_customer_not_exists(session, "invalid-email")


def test_empty_email_rejected(client, session):
    """Test that empty email string is rejected"""
    response = client.post(
        "/api/customers/",
        data=json.dumps({"email": ""}),
        content_type="application/json",
    )
    assert response.status_code == 400
    data = json.loads(response.data)
    assert data["success"] is False
    assert data["message"] == "An email address must have an @-sign."

    assert_customer_not_exists(session, "")


def test_missing_email_field_rejected(client):
    """Test that request without email field is rejected"""
    response = client.post(
        "/api/customers/",
        data=json.dumps({}),
        content_type="application/json",
    )
    assert response.status_code == 400
    data = json.loads(response.data)
    assert data["success"] is False
    assert data["message"] == "Email is required"


@patch("backend.api.validate_email")
def test_email_validation_error_handled(mock_validate_email, client, session):
    """Test that email validation errors are properly handled and returned"""
    error_message = "The email address is not valid."
    mock_validate_email_error(mock_validate_email, error_message)

    response = client.post(
        "/api/customers/",
        data=json.dumps({"email": "test@example.com"}),
        content_type="application/json",
    )
    assert response.status_code == 400
    data = json.loads(response.data)
    assert data["success"] is False
    assert data["message"] == error_message

    assert_customer_not_exists(session, "test@example.com")
