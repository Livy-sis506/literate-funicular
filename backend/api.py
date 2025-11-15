"""API routes"""

from email_validator import EmailNotValidError, validate_email
from flask import Blueprint, current_app, jsonify, request
from sqlalchemy.exc import SQLAlchemyError
from sqlmodel import select

from database import get_session
from models import Customer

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
