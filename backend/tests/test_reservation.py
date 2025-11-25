"""Tests for reservation API endpoints"""

import json
from datetime import datetime
from unittest.mock import MagicMock, patch

from email_validator import EmailNotValidError
from sqlalchemy import text
from sqlmodel import select

from backend.models import Customer
from backend.models.reservation import (
    NUMBER_OF_TABLES,
    RESERVATION_DURATION_HOURS,
    Reservation,
)


def mock_validate_email_success(mock_validate_email, email):
    """Helper function to mock validate_email for success scenarios"""
    mock_email_result = MagicMock()
    mock_email_result.email = email
    mock_email_result.normalized = email
    mock_validate_email.return_value = mock_email_result


def mock_validate_email_error(mock_validate_email, error_message):
    """Helper function to mock validate_email to raise EmailNotValidError"""
    mock_validate_email.side_effect = EmailNotValidError(error_message)


@patch("backend.schemas.reservation.validate_email")
def test_create_reservation_with_new_customer(mock_validate_email, client, session):
    """Test creating a reservation with a new customer"""
    mock_validate_email_success(mock_validate_email, "newuser@example.com")

    reservation_data = {
        "timeSlotStartsAt": "2025-12-01T19:00:00",
        "numberOfGuests": 4,
        "name": "John Doe",
        "email": "newuser@example.com",
        "phone": "(212) 456-7890",
    }

    response = client.post(
        "/api/reservations",
        data=json.dumps(reservation_data),
        content_type="application/json",
    )

    assert response.status_code == 201
    data = json.loads(response.data)
    assert data["success"] is True
    assert "reservationId" in data
    assert "tableNumber" in data
    assert data["tableNumber"] == 1  # First available table
    assert "message" in data

    # Verify customer was created
    customer_statement = select(Customer).where(Customer.email == "newuser@example.com")
    customer = session.exec(customer_statement).first()
    assert customer is not None
    assert customer.name == "John Doe"
    assert customer.phone == "+12124567890"  # E164 format
    assert customer.newsletter_signup is False

    # Verify reservation was created
    reservation_statement = select(Reservation).where(
        Reservation.id == data["reservationId"]
    )
    reservation = session.exec(reservation_statement).first()
    assert reservation is not None
    assert reservation.customer_id == customer.id
    assert reservation.table_number == 1
    assert reservation.number_of_guests == 4


@patch("backend.schemas.reservation.validate_email")
def test_create_reservation_with_existing_customer(
    mock_validate_email, client, session
):
    """Test creating a reservation with an existing customer updates their info"""
    mock_validate_email_success(mock_validate_email, "existing@example.com")

    # Create existing customer
    existing_customer = Customer(
        email="existing@example.com",
        name="Old Name",
        phone="+13105551000",
        newsletter_signup=True,
    )
    session.add(existing_customer)
    session.commit()
    customer_id = existing_customer.id

    reservation_data = {
        "timeSlotStartsAt": "2025-12-01T19:00:00",
        "numberOfGuests": 2,
        "name": "Updated Name",
        "email": "existing@example.com",
        "phone": "(310) 555-2000",
    }

    response = client.post(
        "/api/reservations",
        data=json.dumps(reservation_data),
        content_type="application/json",
    )

    assert response.status_code == 201
    data = json.loads(response.data)
    assert data["success"] is True

    # Verify customer was updated
    session.expire(existing_customer)
    customer_statement = select(Customer).where(
        Customer.email == "existing@example.com"
    )
    customer = session.exec(customer_statement).first()
    assert customer.id == customer_id  # Same customer
    assert customer.name == "Updated Name"  # Name updated
    assert customer.phone == "+13105552000"  # Phone updated in E164 format
    assert customer.newsletter_signup is True  # Newsletter status unchanged


@patch("backend.schemas.reservation.validate_email")
def test_reservation_without_phone(mock_validate_email, client, session):
    """Test creating a reservation without phone number"""
    mock_validate_email_success(mock_validate_email, "nophone@example.com")

    reservation_data = {
        "timeSlotStartsAt": "2025-12-01T19:00:00",
        "numberOfGuests": 3,
        "name": "Jane Smith",
        "email": "nophone@example.com",
    }

    response = client.post(
        "/api/reservations",
        data=json.dumps(reservation_data),
        content_type="application/json",
    )

    assert response.status_code == 201
    data = json.loads(response.data)
    assert data["success"] is True

    # Verify customer was created without phone
    customer_statement = select(Customer).where(Customer.email == "nophone@example.com")
    customer = session.exec(customer_statement).first()
    assert customer is not None
    assert customer.phone is None


@patch("backend.schemas.reservation.validate_email")
def test_all_tables_booked_returns_409(mock_validate_email, client, session):
    """Test that 409 is returned when all 30 tables are booked"""
    # pylint: disable=unused-argument

    # Book all 30 tables for the same time slot using the API
    time_slot = datetime(2025, 12, 1, 19, 0, 0)
    for table_num in range(1, NUMBER_OF_TABLES + 1):
        mock_validate_email_success(
            mock_validate_email, f"customer{table_num}@example.com"
        )
        reservation_data = {
            "timeSlotStartsAt": time_slot.isoformat(),
            "numberOfGuests": 2,
            "name": f"Customer {table_num}",
            "email": f"customer{table_num}@example.com",
        }
        response = client.post(
            "/api/reservations",
            data=json.dumps(reservation_data),
            content_type="application/json",
        )
        assert response.status_code == 201  # All 30 should succeed

    # Try to create reservation #31 at the same time
    mock_validate_email_success(mock_validate_email, "test@example.com")
    reservation_data = {
        "timeSlotStartsAt": time_slot.isoformat(),
        "numberOfGuests": 2,
        "name": "New Customer",
        "email": "test@example.com",
    }

    response = client.post(
        "/api/reservations",
        data=json.dumps(reservation_data),
        content_type="application/json",
    )

    assert response.status_code == 409
    data = json.loads(response.data)
    assert data["success"] is False
    assert "no tables are available" in data["message"]


@patch("backend.schemas.reservation.validate_email")
def test_overlapping_reservation_detected(mock_validate_email, client, session):
    """Test that overlapping reservations are detected correctly"""
    # pylint: disable=unused-argument

    # Create a reservation at 18:00 using the API (blocks table 1 until 21:00)
    existing_time = datetime(2025, 12, 1, 18, 0, 0)
    mock_validate_email_success(mock_validate_email, "existing@example.com")
    first_reservation_data = {
        "timeSlotStartsAt": existing_time.isoformat(),
        "numberOfGuests": 2,
        "name": "First Customer",
        "email": "existing@example.com",
    }
    response = client.post(
        "/api/reservations",
        data=json.dumps(first_reservation_data),
        content_type="application/json",
    )
    assert response.status_code == 201
    first_data = json.loads(response.data)
    assert first_data["tableNumber"] == 1  # Should get table 1

    # Try to create a reservation at 20:00 (overlaps with existing reservation)
    mock_validate_email_success(mock_validate_email, "overlap@example.com")
    overlapping_time = datetime(2025, 12, 1, 20, 0, 0)
    reservation_data = {
        "timeSlotStartsAt": overlapping_time.isoformat(),
        "numberOfGuests": 2,
        "name": "Overlap Customer",
        "email": "overlap@example.com",
    }

    response = client.post(
        "/api/reservations",
        data=json.dumps(reservation_data),
        content_type="application/json",
    )

    # Should succeed but assign a different table (table 2)
    assert response.status_code == 201
    data = json.loads(response.data)
    assert data["success"] is True
    assert data["tableNumber"] == 2  # Table 1 is occupied, so table 2 is assigned


@patch("backend.schemas.reservation.validate_email")
def test_multiple_non_overlapping_reservations(mock_validate_email, client, session):
    """Test that multiple non-overlapping reservations for the same table succeed"""
    # pylint: disable=unused-argument
    mock_validate_email_success(mock_validate_email, "nonoverlap@example.com")

    # Create a reservation at 18:00 (blocks until 21:00)
    reservation_data_1 = {
        "timeSlotStartsAt": "2025-12-01T18:00:00",
        "numberOfGuests": 2,
        "name": "First Customer",
        "email": "first@example.com",
    }

    response = client.post(
        "/api/reservations",
        data=json.dumps(reservation_data_1),
        content_type="application/json",
    )
    assert response.status_code == 201
    data1 = json.loads(response.data)
    assert data1["tableNumber"] == 1

    # Create another reservation at 22:00 (after first one ends at 21:00)
    reservation_data_2 = {
        "timeSlotStartsAt": "2025-12-01T22:00:00",
        "numberOfGuests": 2,
        "name": "Second Customer",
        "email": "second@example.com",
    }

    response = client.post(
        "/api/reservations",
        data=json.dumps(reservation_data_2),
        content_type="application/json",
    )
    assert response.status_code == 201
    data2 = json.loads(response.data)
    # Should get table 1 again since it's available after 21:00
    assert data2["tableNumber"] == 1


def test_missing_required_field_returns_400(client):
    """Test that missing required fields return 400 error"""
    incomplete_data = {
        "numberOfGuests": 2,
        "name": "Test User",
        # Missing timeSlotStartsAt and email
    }

    response = client.post(
        "/api/reservations",
        data=json.dumps(incomplete_data),
        content_type="application/json",
    )

    assert response.status_code == 400
    data = json.loads(response.data)
    assert data["success"] is False
    # Pydantic reports the first missing field
    assert "Field required" in data["message"] or "required" in data["message"].lower()


def test_invalid_email_format_returns_400(client):
    """Test that invalid email format returns 400 error"""
    reservation_data = {
        "timeSlotStartsAt": "2025-12-01T19:00:00",
        "numberOfGuests": 2,
        "name": "Test User",
        "email": "invalid-email",
    }

    response = client.post(
        "/api/reservations",
        data=json.dumps(reservation_data),
        content_type="application/json",
    )

    assert response.status_code == 400
    data = json.loads(response.data)
    assert data["success"] is False
    assert "@-sign" in data["message"]


def test_invalid_datetime_format_returns_400(client):
    """Test that invalid datetime format returns 400 error"""
    with patch("backend.schemas.reservation.validate_email") as mock_validate_email:
        mock_validate_email_success(mock_validate_email, "test@example.com")

        reservation_data = {
            "timeSlotStartsAt": "not-a-valid-datetime",
            "numberOfGuests": 2,
            "name": "Test User",
            "email": "test@example.com",
        }

        response = client.post(
            "/api/reservations",
            data=json.dumps(reservation_data),
            content_type="application/json",
        )

        assert response.status_code == 400
        data = json.loads(response.data)
        assert data["success"] is False
        assert "Invalid datetime format" in data["message"]


def test_invalid_number_of_guests_returns_400(client):
    """Test that invalid numberOfGuests returns 400 error"""
    with patch("backend.schemas.reservation.validate_email") as mock_validate_email:
        mock_validate_email_success(mock_validate_email, "test@example.com")

        # Test with zero guests
        reservation_data = {
            "timeSlotStartsAt": "2025-12-01T19:00:00",
            "numberOfGuests": 0,
            "name": "Test User",
            "email": "test@example.com",
        }

        response = client.post(
            "/api/reservations",
            data=json.dumps(reservation_data),
            content_type="application/json",
        )

        assert response.status_code == 400
        data = json.loads(response.data)
        assert data["success"] is False
        # Pydantic validation message for ge=1
        assert (
            "greater than or equal to 1" in data["message"]
            or "positive" in data["message"].lower()
        )


def test_empty_name_returns_400(client):
    """Test that empty name returns 400 error"""
    with patch("backend.schemas.reservation.validate_email") as mock_validate_email:
        mock_validate_email_success(mock_validate_email, "test@example.com")

        reservation_data = {
            "timeSlotStartsAt": "2025-12-01T19:00:00",
            "numberOfGuests": 2,
            "name": "   ",  # Just whitespace
            "email": "test@example.com",
        }

        response = client.post(
            "/api/reservations",
            data=json.dumps(reservation_data),
            content_type="application/json",
        )

        assert response.status_code == 400
        data = json.loads(response.data)
        assert data["success"] is False
        assert "cannot be empty" in data["message"]


def test_empty_request_body_returns_400(client):
    """Test that empty request body returns 400 error"""
    response = client.post(
        "/api/reservations",
        data=json.dumps(None),
        content_type="application/json",
    )

    assert response.status_code == 400
    # Flask returns HTML error for invalid JSON, check status code is sufficient


@patch("backend.schemas.reservation.validate_email")
def test_reservation_duration_is_three_hours(mock_validate_email, client, session):
    """Test that reservations properly block tables for 3 hours"""
    # pylint: disable=unused-argument

    # Verify the constant is set correctly
    assert RESERVATION_DURATION_HOURS == 3

    # Create a reservation at 18:00 using the API
    first_time = datetime(2025, 12, 1, 18, 0, 0)
    mock_validate_email_success(mock_validate_email, "first@example.com")
    first_reservation_data = {
        "timeSlotStartsAt": first_time.isoformat(),
        "numberOfGuests": 2,
        "name": "First Customer",
        "email": "first@example.com",
    }
    response = client.post(
        "/api/reservations",
        data=json.dumps(first_reservation_data),
        content_type="application/json",
    )
    assert response.status_code == 201
    first_data = json.loads(response.data)
    assert first_data["tableNumber"] == 1

    # Try to book at 20:59 (2:59 hours later, should overlap)
    mock_validate_email_success(mock_validate_email, "duration@example.com")
    almost_end_time = datetime(2025, 12, 1, 20, 59, 0)
    reservation_data = {
        "timeSlotStartsAt": almost_end_time.isoformat(),
        "numberOfGuests": 2,
        "name": "Test User",
        "email": "duration@example.com",
    }

    response = client.post(
        "/api/reservations",
        data=json.dumps(reservation_data),
        content_type="application/json",
    )

    assert response.status_code == 201
    data = json.loads(response.data)
    # Should get table 2 because table 1 is still occupied
    assert data["tableNumber"] == 2

    # Try to book at exactly 21:00 (3 hours later, should not overlap)
    mock_validate_email_success(mock_validate_email, "duration2@example.com")
    end_time = datetime(2025, 12, 1, 21, 0, 0)
    reservation_data_3 = {
        "timeSlotStartsAt": end_time.isoformat(),
        "numberOfGuests": 2,
        "name": "Third Customer",
        "email": "duration2@example.com",
    }

    response = client.post(
        "/api/reservations",
        data=json.dumps(reservation_data_3),
        content_type="application/json",
    )

    assert response.status_code == 201
    data = json.loads(response.data)
    # Should get table 1 again as it's now available
    assert data["tableNumber"] == 1


@patch("backend.schemas.reservation.validate_email")
def test_delete_customer_sets_null_on_reservation(mock_validate_email, client, session):
    """Test that deleting a customer sets customer_id to NULL in reservation (ON DELETE SET NULL)"""
    mock_validate_email_success(mock_validate_email, "deletetest@example.com")

    # Create a reservation
    reservation_data = {
        "timeSlotStartsAt": "2025-12-01T19:00:00",
        "numberOfGuests": 2,
        "name": "Delete Test User",
        "email": "deletetest@example.com",
        "phone": "(415) 555-1234",
    }

    response = client.post(
        "/api/reservations",
        data=json.dumps(reservation_data),
        content_type="application/json",
    )

    assert response.status_code == 201
    data = json.loads(response.data)
    reservation_id = data["reservationId"]

    # Verify reservation exists with customer_id
    reservation = session.get(Reservation, reservation_id)
    assert reservation is not None
    assert reservation.customer_id is not None
    customer_id = reservation.customer_id

    # Delete the customer
    customer = session.get(Customer, customer_id)
    assert customer is not None
    session.delete(customer)
    session.commit()

    # Verify reservation still exists but customer_id is NULL
    session.expire_all()  # Refresh from database
    reservation = session.get(Reservation, reservation_id)
    assert reservation is not None
    assert reservation.customer_id is None
    assert reservation.table_number == data["tableNumber"]


@patch("backend.schemas.reservation.validate_email")
def test_update_customer_id_cascades_to_reservation(
    mock_validate_email, client, session
):
    """Test that updating a customer ID cascades to reservation (ON UPDATE CASCADE)"""
    mock_validate_email_success(mock_validate_email, "updatetest@example.com")

    # Create a reservation
    reservation_data = {
        "timeSlotStartsAt": "2025-12-01T20:00:00",
        "numberOfGuests": 3,
        "name": "Update Test User",
        "email": "updatetest@example.com",
    }

    response = client.post(
        "/api/reservations",
        data=json.dumps(reservation_data),
        content_type="application/json",
    )

    assert response.status_code == 201
    data = json.loads(response.data)
    reservation_id = data["reservationId"]

    # Get current customer_id
    reservation = session.get(Reservation, reservation_id)
    assert reservation is not None
    old_customer_id = reservation.customer_id
    assert old_customer_id is not None

    # Update customer ID (this would normally not be done in application code,
    # but we're testing the database constraint)
    customer = session.get(Customer, old_customer_id)
    assert customer is not None

    # Create a new customer ID by directly manipulating the database
    # Note: In real scenarios, you wouldn't manually update primary keys,
    # but this tests the CASCADE behavior
    new_customer_id = 99999

    # Use raw SQL to update the primary key (SQLAlchemy doesn't allow this easily)
    session.execute(
        text(
            f"UPDATE customers SET id = {new_customer_id} WHERE id = {old_customer_id}"
        )
    )
    session.commit()

    # Verify reservation's customer_id was updated due to CASCADE
    session.expire_all()  # Refresh from database
    reservation = session.get(Reservation, reservation_id)
    assert reservation is not None
    assert reservation.customer_id == new_customer_id


@patch("backend.schemas.reservation.validate_email")
def test_phone_number_local_us_format(mock_validate_email, client, session):
    """Test that local US phone number formats are validated and normalized"""
    mock_validate_email_success(mock_validate_email, "usphone@example.com")

    # Test various US phone number formats (all represent the same number: +1-212-555-1234)
    test_formats = [
        "(212) 555-1234",
        "212-555-1234",
        "2125551234",
        "212.555.1234",
    ]

    for phone_format in test_formats:
        reservation_data = {
            "timeSlotStartsAt": "2025-12-01T19:00:00",
            "numberOfGuests": 2,
            "name": "US Phone Test",
            "email": "usphone@example.com",
            "phone": phone_format,
        }

        response = client.post(
            "/api/reservations",
            data=json.dumps(reservation_data),
            content_type="application/json",
        )

        assert response.status_code == 201
        data = json.loads(response.data)
        assert data["success"] is True

        # Verify phone number was normalized to E164 format
        customer_statement = select(Customer).where(
            Customer.email == "usphone@example.com"
        )
        customer = session.exec(customer_statement).first()
        assert customer is not None
        assert customer.phone == "+12125551234"

        # Clean up for next iteration
        session.delete(customer)
        session.commit()


@patch("backend.schemas.reservation.validate_email")
def test_phone_number_international_format(mock_validate_email, client, session):
    """Test that international phone numbers (Germany) are validated correctly"""
    mock_validate_email_success(mock_validate_email, "germany@example.com")

    # Test German phone number format
    reservation_data = {
        "timeSlotStartsAt": "2025-12-01T19:00:00",
        "numberOfGuests": 2,
        "name": "German Phone Test",
        "email": "germany@example.com",
        "phone": "+49 30 12345678",
    }

    response = client.post(
        "/api/reservations",
        data=json.dumps(reservation_data),
        content_type="application/json",
    )

    assert response.status_code == 201
    data = json.loads(response.data)
    assert data["success"] is True

    # Verify phone number was normalized to E164 format
    customer_statement = select(Customer).where(Customer.email == "germany@example.com")
    customer = session.exec(customer_statement).first()
    assert customer is not None
    assert customer.phone == "+493012345678"


@patch("backend.schemas.reservation.validate_email")
def test_phone_number_invalid_rejected(mock_validate_email, client, session):
    """Test that invalid phone numbers are rejected"""
    # pylint: disable=unused-argument
    mock_validate_email_success(mock_validate_email, "invalid@example.com")

    # Test various invalid phone number formats
    invalid_phones = [
        "123",  # Too short
        "not-a-phone",  # Not numeric
        "000-000-0000",  # Invalid number
        "1234567890123456789",  # Too long
    ]

    for invalid_phone in invalid_phones:
        reservation_data = {
            "timeSlotStartsAt": "2025-12-01T19:00:00",
            "numberOfGuests": 2,
            "name": "Invalid Phone Test",
            "email": "invalid@example.com",
            "phone": invalid_phone,
        }

        response = client.post(
            "/api/reservations",
            data=json.dumps(reservation_data),
            content_type="application/json",
        )

        assert response.status_code == 400
        data = json.loads(response.data)
        assert data["success"] is False
        assert (
            "phone" in data["message"].lower() or "invalid" in data["message"].lower()
        )


@patch("backend.schemas.reservation.validate_email")
def test_past_time_slot_rejected(mock_validate_email, client, session):
    """Test that reservations with time slots in the past are rejected"""
    # pylint: disable=unused-argument
    mock_validate_email_success(mock_validate_email, "past@example.com")

    # Try to book a time slot in the past (1 year ago)
    reservation_data = {
        "timeSlotStartsAt": "2024-01-01T19:00:00",
        "numberOfGuests": 2,
        "name": "Past Test User",
        "email": "past@example.com",
    }

    response = client.post(
        "/api/reservations",
        data=json.dumps(reservation_data),
        content_type="application/json",
    )

    assert response.status_code == 400
    data = json.loads(response.data)
    assert data["success"] is False
    assert "past" in data["message"].lower()
