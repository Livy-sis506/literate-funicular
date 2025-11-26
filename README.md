# msse-web-app

[![CI](https://github.com/TheWhiteSword/msse-web-app/actions/workflows/ci.yml/badge.svg)](https://github.com/TheWhiteSword/msse-web-app/actions/workflows/ci.yml)

Full Stack System for Cafe Fausse using Flask and React

## Getting Started

### Prerequisites

- Docker

### Setup

1. Navigate to the root folder on your terminal

2. Copy the environment template to create your `.env` file:
   ```bash
   cp template.env .env
   ```

3. Start the development server:
   ```bash
   docker compose up webserver
   ```

4. The server will be accessible at http://localhost:8080 (Flask server)
