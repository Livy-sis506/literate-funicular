"""Reservation model for Café Fausse."""

from datetime import datetime
from typing import Optional

from sqlmodel import Field, SQLModel


class Reservation(SQLModel, table=True):
    """Reservation table for storing restaurant table bookings.

    Attributes:
        id: Unique reservation identifier (auto-generated)
        customer_id: Foreign key reference to Customer.id
        time_slot_starts_at: Date and time of the reservation
        table_number: Assigned table number (1-30)
    """

    __tablename__ = "reservations"

    id: Optional[int] = Field(default=None, primary_key=True)
    customer_id: int = Field(foreign_key="customers.id", index=True)
    time_slot_starts_at: datetime = Field(ge=datetime.now())
    table_number: int = Field(ge=1, le=30)  # Table numbers from 1 to 30
