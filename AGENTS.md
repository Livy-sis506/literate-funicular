# Cafe Café Fausse
This file provides AI agents with quick reference information about the Café Fausse web application project.

## Commands
- Formatting: `docker compose run --rm format`
- Linting: `docker compose run --rm lint`
- Testing: `docker compose run --rm test`
- Vite Build: `docker compose run --rm vite-build`

## Project Scope

**Café Fausse** is a responsive full-stack web application for a fine-dining Italian restaurant.

**Core Features:**
- **5 Web Pages**: Home, Menu, Reservations, About Us, Gallery
- **Reservation System**: Table booking with availability checking (30 tables total)
- **Newsletter Signup**: Email subscription with database storage
- **Menu Display**: Categorized items (Starters, Main Courses, Desserts, Beverages)
- **Gallery**: Restaurant images, awards, and customer testimonials with lightbox feature

**Database Schema:**
- **Customers**: Customer ID, Name, Email, Phone, Newsletter Signup
- **Reservations**: Reservation ID, Customer ID, Time Slot, Table Number

## REST API Endpoints
- follow a resourceful REST API model

**Reservations:**
- `POST /api/reservations` - Create a new reservation
  - Request: `{ timeSlotStartsAt, numberOfGuests, name, email, phone? }`
  - Response: `{ success, reservationId?, tableNumber?, message }`
  - Validates availability, assigns random table (1-30), creates customer record if needed
- `GET /api/reservations/availability?timeSlot=<datetime>` - Check table availability
  - Response: `{ available: boolean, tablesRemaining?: number }`

**Customers:**
- `POST /api/customers/` - Create or update a customer (used for newsletter subscription)
  - Request: `{ email }`
  - Response: `{ success, message }`
  - Validates email format and stores in Customers table

**Error Handling:**
- All endpoints return appropriate HTTP status codes (200, 201, 400, 404, 500)
- Error responses include user-friendly messages

## Tech Stack

**Frontend:**
- React with JSX
- Vite development server port 3000 
- Integrated with Flask Backend via https://github.com/abilian/flask-vite
- CSS (Flexbox or Grid for responsive design)

**Backend:**
- Flask (Python)
- uv package manager
- RESTful API endpoints
- Port 8080
- pytest as testing library

**Database:**
- PostgreSQL, see database.py
- SQLModel (ORM): https://sqlmodel.tiangolo.com/

**Development Environment:**
- Docker & Docker Compose
- honcho for process management (runs Flask + Vite concurrently)
- Development entrypoint script for dependency installation

**Deployment:**
- Kamal

## Coding Guidelines

**Code Quality:**
- Write modular, well-documented code
- Follow RESTful API design principles
- Maintain clear separation between frontend and backend
- Implement backend, and specifically tests for the /api endpoint

**Responsive Design:**
- Support desktop, tablet, and mobile devices
- Use CSS Flexbox or Grid for layouts
- Ensure consistent branding and visual appeal

**Cross-Browser Compatibility:**
- Test on Chrome, Firefox, Safari, and Edge
- Ensure consistent functionality across browsers

**Performance Targets:**
- Page load time: ≤ 3 seconds (standard broadband)
- Form processing: ≤ 2 seconds (reservations, newsletter signup)

**Data Integrity:**
- Prevent double bookings in reservation system
- Validate all form inputs (email format, required fields)
- Handle errors gracefully with user-friendly messages

**User Experience:**
- Intuitive navigation
- Clear feedback for user actions (success/error messages)
- Accessible and easy-to-use interfaces
