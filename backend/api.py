"""API routes"""

from email_validator import EmailNotValidError, validate_email
from flask import Blueprint, current_app, jsonify, request
from pydantic import ValidationError
from sqlalchemy.exc import SQLAlchemyError
from sqlmodel import select

from backend.database import get_session
from backend.models import Customer
from backend.models.reservation import Reservation, find_available_table
from backend.schemas.reservation import ReservationRequest

api_bp = Blueprint("api", __name__, url_prefix="/api")


@api_bp.route("/ping", methods=["GET"])
def ping():
    """Health check endpoint - only available in debug mode"""
    if not current_app.debug:
        return jsonify({"error": "Not Found"}), 404
    return jsonify({"status": "ok", "message": "pong"}), 200


@api_bp.route("/customers/", methods=["POST"])
def create_customer():
    """Create or update a customer (used for newsletter subscription)"""
    data = request.get_json()

    if not data or "email" not in data:
        return jsonify({"success": False, "message": "Email is required"}), 400

    email = data["email"].strip()

    # Validate email format using email-validator library
    try:
        valid = validate_email(email)
        email = (
            valid.normalized
        )  # Normalization ensures real uniqueness of emails in the database
    except EmailNotValidError as e:
        return jsonify({"success": False, "message": str(e)}), 400

    success_status = 200
    try:
        session = next(get_session())
        # Check if customer already exists
        statement = select(Customer).where(Customer.email == email)
        customer = session.exec(statement).first()

        if customer:
            if customer.newsletter_signup:
                return (
                    jsonify(
                        {"success": True, "message": "Already subscribed to newsletter"}
                    ),
                    200,
                )

            # Update existing customer's newsletter signup status
            customer.newsletter_signup = True
            session.add(customer)
        else:
            # Create new customer record with email as name (required field)
            customer = Customer(
                email=email,
                newsletter_signup=True,
            )
            session.add(customer)
            success_status = 201  # HTTP 201 Created

        session.commit()
        session.close()
    except SQLAlchemyError as e:
        current_app.logger.error("Database error during newsletter subscription: %s", e)
        return (
            jsonify({"success": False, "message": "Failed to process subscription"}),
            500,
        )

    return (
        jsonify({"success": True, "message": "Successfully subscribed to newsletter"}),
        success_status,
    )


@api_bp.route("/reservations", methods=["POST"])
def create_reservation():
    """Create a new reservation with table availability checking"""
    # Validate and parse request data using Pydantic
    try:
        reservation_req = ReservationRequest.model_validate(request.get_json())
        current_app.logger.info("Reservation request: %s", reservation_req)
    except ValidationError as e:
        # Extract first error message for user-friendly response
        first_error = e.errors()[0]
        field_name = first_error["loc"][0] if first_error["loc"] else "field"
        error_msg = first_error["msg"]
        current_app.logger.error("Validation error during reservation creation: %s", e)
        return jsonify({"success": False, "message": f"{field_name}: {error_msg}"}), 400

    try:
        session = next(get_session())

        # Find available table
        time_slot_starts_at = reservation_req.get_parsed_datetime()
        available_table = find_available_table(session, time_slot_starts_at)

        if available_table is None:
            session.close()
            return (
                jsonify(
                    {
                        "success": False,
                        "message": "Unfortunately, no tables are available at the requested time",
                    }
                ),
                409,
            )

        # Create or update customer
        statement = select(Customer).where(Customer.email == reservation_req.email)
        customer = session.exec(statement).first()

        if customer:
            customer.name = reservation_req.name
            if reservation_req.phone:
                customer.phone = reservation_req.phone
            session.add(customer)
        else:
            customer = Customer(
                email=reservation_req.email,
                name=reservation_req.name,
                phone=reservation_req.phone,
                newsletter_signup=False,
            )
            session.add(customer)
            session.flush()

        # Create reservation
        reservation = Reservation(
            customer_id=customer.id,
            table_number=available_table,
            time_slot_starts_at=time_slot_starts_at,
            number_of_guests=reservation_req.number_of_guests,
        )
        session.add(reservation)
        session.commit()

        reservation_id = reservation.id
        session.close()
        formatted_time = time_slot_starts_at.strftime("%B %d, %Y at %I:%M %p")
        message = (
            f"Reservation created successfully. "
            f"We're excited to host you on {formatted_time}"
        )
        return (
            jsonify(
                {
                    "success": True,
                    "reservationId": reservation_id,
                    "tableNumber": available_table,
                    "message": message,
                }
            ),
            201,
        )

    except SQLAlchemyError as e:
        current_app.logger.error("Database error during reservation creation: %s", e)
        return (
            jsonify(
                {
                    "success": False,
                    "message": "Failed to create reservation. Please try again later.",
                }
            ),
            500,
        )
