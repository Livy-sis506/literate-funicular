"""Reservation model for Café Fausse."""

from datetime import datetime, timedelta
from typing import Optional

from sqlalchemy import Column, ForeignKey, Index, Integer
from sqlmodel import Field, Session, SQLModel, select

# Constants for reservation management
NUMBER_OF_TABLES = 30  # Total number of tables available in the restaurant
RESERVATION_DURATION_HOURS = 3  # Duration each reservation blocks a table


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
    customer_id: Optional[int] = Field(
        default=None,
        sa_column=Column(
            Integer,
            ForeignKey("customers.id", onupdate="CASCADE", ondelete="SET NULL"),
            index=True,
        ),
    )
    number_of_guests: int = Field(ge=1)
    table_number: int = Field(ge=1, le=NUMBER_OF_TABLES)  # Table numbers from 1 to 30
    time_slot_starts_at: datetime = Field(ge=datetime.now())


# BRIN index on time_slot_starts_at for efficient range queries
Index(
    "idx_reservations_time_slot_brin",
    Reservation.time_slot_starts_at,
    postgresql_using="brin",
)


def _tables_available_at(session: Session, check_time: datetime) -> set[int]:
    """Get set of available tables at a specific time.

    Args:
        session: Database session for querying reservations
        check_time: The time to check for table availability

    Returns:
        Set of available table numbers at the given time
    """
    # Query tables occupied at the check time
    # Tables are occupied if their reservation ends after the check time
    # and started before the check time
    occupied_tables = set(
        session.exec(
            select(Reservation.table_number).where(
                Reservation.time_slot_starts_at
                > check_time - timedelta(hours=RESERVATION_DURATION_HOURS),
                Reservation.time_slot_starts_at <= check_time,
            )
        ).all()
    )

    # Return all tables minus occupied ones
    return set(range(1, NUMBER_OF_TABLES + 1)) - occupied_tables


def find_available_table(
    session: Session, time_slot_starts_at: datetime
) -> Optional[int]:
    """Find the first available table for a given time slot.

    Args:
        session: Database session for querying reservations
        time_slot_starts_at: The requested reservation start time

    Returns:
        The first available table number, or None if all tables are booked

    Note:
        This function checks table availability at both the start and end times
        of the requested reservation. A table is available only if it's free
        during the entire reservation window.
    """
    reservation_end_time = time_slot_starts_at + timedelta(
        hours=RESERVATION_DURATION_HOURS
    )

    tables_free_at_start = _tables_available_at(session, time_slot_starts_at)
    tables_free_at_end = _tables_available_at(session, reservation_end_time)

    # Find intersection: tables that are free at both start and end times
    available_tables = tables_free_at_start & tables_free_at_end

    # Assign tables with lower numbers first
    if available_tables:
        return min(available_tables)

    return None  # All tables are booked
