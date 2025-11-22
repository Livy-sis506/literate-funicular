ARG PYTHON_VERSION
ARG DEBIAN_VERSION
FROM astral/uv:python${PYTHON_VERSION}-${DEBIAN_VERSION}-slim AS base

WORKDIR /app

# Install prerequisites
RUN apt-get update && apt-get install -y curl

# Install npm for frontend dependencies
ARG NVM_VERSION
ARG NODE_VERSION
RUN curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v${NVM_VERSION}/install.sh | bash && \
    . "$HOME/.nvm/nvm.sh" && nvm install --default ${NODE_VERSION}

FROM base AS development

# Development entrypoint to install backend & frontend dependencies on startup
RUN ln -s /app/bin/development-entrypoint /usr/local/bin/development-entrypoint
ENTRYPOINT ["development-entrypoint"]

# Run processes (Flask + Vite) from Procfile
CMD ["uv", "run", "honcho", "start"]

FROM base AS production

# Optimize layer caching 
COPY ./pyproject.toml ./uv.lock ./
RUN uv sync --locked --no-dev --group production

ENV FLASK_APP=backend.app
COPY ./ ./
RUN export NVM_DIR="$HOME/.nvm" && [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh" && uv run flask vite install  && uv run flask vite build
# Use gunicorn WSGI server for production
# TODO: Read port from .env?
CMD ["uv", "run", "gunicorn", "-w", "4", "-b", "0.0.0.0:8080", "backend.app:app"]
