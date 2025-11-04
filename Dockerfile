FROM astral/uv:python3.14-bookworm-slim AS development

WORKDIR /app

# Install dependencies first (better layer caching)
COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --no-install-project

# Default Flask port
EXPOSE 3000
CMD ["uv", "run", "flask", "run", "--host=0.0.0.0", "--port=3000"]

FROM development AS production
COPY ./ ./