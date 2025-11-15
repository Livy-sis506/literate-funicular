# **Software Requirements Specification (SRS)**

## **Project: Café Fausse Website Development**

## 1. Introduction

### 1.1 Purpose

This document defines the requirements for the Café Fausse Web
Application.

### 1.2 Scope

The Café Fausse Website is a responsive, full-stack application
providing restaurant information, menu browsing, table reservations, and
a gallery of awards and testimonials. It will be built using: - React
(JSX) for the front-end - Flask for the back-end - PostgreSQL for data
management

## 2. Overall Description

### 2.1 Product Perspective

The web application will function as the digital front door for Café
Fausse, combining a visually appealing React front-end with a Flask
back-end handling reservations and newsletter subscriptions. A
PostgreSQL database will store reservations and customer records.

### 2.2 Product Functions

-   Web Pages

    -   Home Page -- restaurant name, contact info, hours, navigation
    -   Menu Page -- structured menu with item details and prices
    -   Reservations Page -- form integrated with reservation system
    -   About Us Page -- history, mission, founder profiles
    -   Gallery Page -- images, awards, testimonials

-   Newsletter Signup

-   Reservation System

    -   Processes bookings
    -   Checks table availability
    -   Assigns tables

### 2.3 User Characteristics

-   Restaurant Customers -- browsing info, menu, reservations
-   Administrators/Managers -- manage content, menu, reservations
-   Development Team -- building the application

### 2.4 Constraints

-   Front-end must use React with JSX
-   Styling must use CSS Flexbox or Grid
-   Back-end must use Flask + PostgreSQL
-   Cross-browser and mobile compatibility required

### 2.5 Assumptions and Dependencies

-   Hosted locally or on a public server
-   Users on modern browsers
-   Proper configuration of React, Flask, PostgreSQL

## 3. Specific Requirements

### 3.1 Functional Requirements

### 3.1.1 Home Page

-   FR-1: Display Café Fausse's name prominently
-   FR-2: Show contact information and hours:
    -   Address: 1234 Culinary Ave, Suite 100, Washington, DC 20002
    -   Phone: (202) 555-4567
    -   Hours:
        -   Mon--Sat: 5:00 PM -- 11:00 PM
        -   Sun: 5:00 PM -- 9:00 PM
-   FR-3: Include high-quality imagery and consistent theme
-   FR-4: Navigation links to Menu, Reservations, About Us, Gallery

### 3.1.2 Menu Page

-   FR-5: Display menu categories with items and prices:

#### Starters

-   Bruschetta --- \$8.50
-   Caesar Salad --- \$9.00

#### Main Courses

-   Grilled Salmon --- \$22.00
-   Ribeye Steak --- \$28.00
-   Vegetable Risotto --- \$18.00

#### Desserts

-   Tiramisu --- \$7.50
-   Cheesecake --- \$7.00

#### Beverages

-   Red Wine (Glass) --- \$10.00
-   White Wine (Glass) --- \$9.00
-   Craft Beer --- \$6.00
-   Espresso --- \$3.00

### 3.1.3 Reservations Page

-   FR-6: Form fields:
    -   Time Slot
    -   Number of Guests
    -   Name
    -   Email
    -   Phone (optional)
-   FR-7: Validate time slot availability
-   FR-8: Assign random table (30 total) if available
-   FR-9: Display success or error messaging

### 3.1.4 About Us Page

-   FR-10: Provide Café Fausse history: Founded in 2010 by Chef Antonio
    Rossi and Maria Lopez, blending traditional Italian flavors with
    modern innovation to deliver unforgettable dining experiences.
-   FR-11: Include founder bios and commitment to quality, service, and
    local sourcing

### 3.1.5 Gallery Page

-   FR-12: Display high-resolution images of:
    -   Restaurant interior
    -   Menu dishes
    -   Events and behind-the-scenes
-   FR-13: Lightbox functionality
-   FR-14: Showcase awards and reviews

#### Awards

-   Culinary Excellence Award -- 2022
-   Restaurant of the Year -- 2023
-   Best Fine Dining Experience -- Foodie Magazine (2023)

#### Customer Reviews

-   "Exceptional ambiance and unforgettable flavors." -- Gourmet Review
-   "A must-visit restaurant for food enthusiasts." -- The Daily Bite

### 3.1.6 Newsletter Signup

-   FR-15: Email format validation
-   FR-16: Store emails in database

### 3.1.7 Reservation System (Back-end)

-   FR-17: PostgreSQL schema:

Customers Table: - Customer ID - Name - Email - Phone - Newsletter
Signup

Reservations Table: - Reservation ID - Customer ID - Time Slot - Table
Number

-   FR-18: Flask logic:
    -   Insert new customers
    -   Check availability
    -   Assign random table
    -   Return confirmation or errors

## 3.2 Non-Functional Requirements

### 3.2.1 Performance

-   NFR-1: Load within 3 seconds
-   NFR-2: Form submissions processed in \< 2 seconds

### 3.2.2 Usability

-   NFR-3: Intuitive UI
-   NFR-4: Branding consistency and appeal

### 3.2.3 Reliability

-   NFR-5: Prevent double bookings
-   NFR-6: Graceful failure handling

### 3.2.4 Portability/Compatibility

-   NFR-7: Compatible with Chrome, Firefox, Safari, Edge
-   NFR-8: Responsive design

### 3.2.5 Maintainability

-   NFR-9: Modular, well-documented code

## 3.3 External Interface Requirements

### 3.3.1 User Interface

-   Clean, modern React interface
-   CSS Flexbox/Grid styles

### 3.3.2 Software Interfaces

-   Front-End: React (JSX)
-   Back-End: Flask API
-   Database: PostgreSQL

### 3.3.3 Communication Interfaces

-   HTTP/HTTPS
-   RESTful endpoints

## 4. Deployment Requirements

-   Must be deployable locally or to a server
-   Provide README with setup, dependencies, and database configuration
