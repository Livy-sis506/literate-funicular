"""Reservation API request/response schemas."""

from datetime import datetime
from typing import Annotated, Optional

import phonenumbers
from email_validator import EmailNotValidError, validate_email
from pydantic import BaseModel, Field as PydanticField, field_validator


class ReservationRequest(BaseModel):
    """Pydantic model for validating reservation creation requests.

    This model handles all input validation for the reservation API endpoint,
    including email normalization, datetime parsing, and field constraints.
    """

    name: Annotated[str, PydanticField(min_length=1, alias="name")]
    email: str
    number_of_guests: Annotated[int, PydanticField(ge=1, alias="numberOfGuests")]
    time_slot_starts_at: Annotated[str, PydanticField(alias="timeSlotStartsAt")]
    phone: Optional[str] = None

    # Normalized values after validation
    normalized_email: Optional[str] = None
    parsed_datetime: Optional[datetime] = None

    @field_validator("name")
    @classmethod
    def validate_name(cls, v: str) -> str:
        """Strip whitespace from customer name."""
        v = v.strip()
        if not v:
            raise ValueError("name cannot be empty")
        return v

    @field_validator("email")
    @classmethod
    def validate_and_normalize_email(cls, v: str) -> str:
        """Validate and normalize email address."""
        try:
            valid = validate_email(v.strip())
            normalized_email = valid.normalized
            return normalized_email
        except EmailNotValidError as e:
            raise ValueError(str(e)) from e

    @field_validator("time_slot_starts_at")
    @classmethod
    def parse_datetime(cls, v: str) -> str:
        """Parse and validate ISO 8601 datetime string."""
        try:
            parsed_dt = datetime.fromisoformat(v.replace("Z", "+00:00"))
        except (ValueError, AttributeError) as e:
            raise ValueError(
                f"Invalid datetime format. Use ISO 8601 format: {str(e)}"
            ) from e

        if parsed_dt < datetime.now():
            raise ValueError("Cannot book a time slot in the past")
        return v

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, v: Optional[str]) -> Optional[str]:
        """Validate and format phone number with US as default region."""
        if not v:
            return None

        v = v.strip()
        if not v:
            return None

        try:
            # Parse phone number with US as default region
            parsed_number = phonenumbers.parse(v, "US")

            # Validate that the number is valid
            if not phonenumbers.is_valid_number(parsed_number):
                raise ValueError("Invalid phone number")

            # Return in E164 format (e.g., +12345678900)
            return phonenumbers.format_number(
                parsed_number, phonenumbers.PhoneNumberFormat.E164
            )
        except phonenumbers.NumberParseException as e:
            raise ValueError(f"Invalid phone number: {str(e)}") from e

    def get_parsed_datetime(self) -> datetime:
        """Get the parsed datetime object."""
        return datetime.fromisoformat(self.time_slot_starts_at.replace("Z", "+00:00"))
