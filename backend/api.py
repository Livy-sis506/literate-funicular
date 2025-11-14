"""API routes"""

from email_validator import EmailNotValidError, validate_email
from flask import Blueprint, current_app, jsonify, request

api_bp = Blueprint("api", __name__, url_prefix="/api")


@api_bp.route("/ping", methods=["GET"])
def ping():
    """Health check endpoint - only available in debug mode"""
    if not current_app.debug:
        return jsonify({"error": "Not Found"}), 404
    return jsonify({"status": "ok", "message": "pong"}), 200


@api_bp.route("/newsletter/subscribe", methods=["POST"])
def newsletter_subscribe():
    """Subscribe to newsletter"""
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

    # TODO: Create or update customer record
    return (
        jsonify({"success": True, "message": "Successfully subscribed to newsletter"}),
        201,
    )
