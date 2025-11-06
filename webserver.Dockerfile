ARG PYTHON_VERSION
ARG DEBIAN_VERSION
FROM astral/uv:python${PYTHON_VERSION}-${DEBIAN_VERSION}-slim AS development

WORKDIR /app

# Install prerequisites
RUN apt-get update && apt-get install -y curl

# Install npm for frontend dependencies
ARG NVM_VERSION
ARG NODE_VERSION
RUN curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v${NVM_VERSION}/install.sh | bash && \
    . "$HOME/.nvm/nvm.sh" && nvm install --default ${NODE_VERSION}

# Development entrypoint to install backend & frontend dependencies on startup
COPY ./bin/development-entrypoint /usr/local/bin/
RUN chmod +x /usr/local/bin/development-entrypoint
ENTRYPOINT ["development-entrypoint"]

# Expose Flask + Vite ports
EXPOSE 8080 3000

# Run processes (Flask + Vite) from Procfile
CMD ["uv", "run", "honcho", "start"]

FROM development AS production
# TODO: Use WSGI server gunicorn for production
# TODO: Copy React app artifact from builder stage to static folder
COPY ./ ./