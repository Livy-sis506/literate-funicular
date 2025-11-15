"""Customer model for Café Fausse."""

from typing import Optional

from sqlmodel import Field, SQLModel


class Customer(SQLModel, table=True):
    """Customer table for storing customer information and newsletter subscriptions.

    Attributes:
        id: Unique customer identifier (auto-generated)
        name: Customer's full name
        email: Customer's email address (unique, indexed)
        phone: Customer's phone number (optional)
        newsletter_signup: Whether customer is subscribed to newsletter
    """

    __tablename__ = "customers"

    id: Optional[int] = Field(default=None, primary_key=True)
    name: Optional[str] = Field(default=None, min_length=1, max_length=255)
    email: str = Field(unique=True, index=True, max_length=255)
    phone: Optional[str] = Field(default=None, max_length=20)
    newsletter_signup: bool = Field(default=False)
