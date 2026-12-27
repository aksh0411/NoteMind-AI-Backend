# Setup

## Requirements

- JDK 21
- PostgreSQL
- Redis
- Google AI, OpenRouter, and Cloudinary credentials

Gradle is provided by the checked-in wrapper; a separate Gradle installation is
not required.

## Get the source

```bash
git clone https://github.com/sukhmmeet/NoteMind-AI-Backend.git
cd NoteMind-AI-Backend
```

Commands below assume the repository root as the working directory.

## Configure services

Create a PostgreSQL database for the application, then start PostgreSQL and a
Redis instance. Export the environment variables used by
`src/main/resources/application.properties` and `application.yml`:

```bash
export DB_URL="jdbc:postgresql://localhost:5432/notemind_ai"
export DB_USERNAME="postgres"
export DB_PASSWORD="your-database-password"
export JWT_SECRET_KEY="$(openssl rand -base64 32)"
export GOOGLE_API_KEY="your-google-ai-key"
export OPENROUTER_API_KEY="your-openrouter-key"
export CLOUD_NAME_CLOUDINARY="your-cloud-name"
export CLOUD_API_KEY_CLOUDINARY="your-cloudinary-api-key"
export CLOUD_API_SECRET_CLOUDINARY="your-cloudinary-api-secret"
export REDIS_HOST="localhost"
export REDIS_PORT="6379"
export REDIS_USERNAME="default"
export REDIS_PASSWORD="your-redis-password"
export REDIS_SSL_ENABLED="false"
```

Use the Redis username, password, port, and TLS setting required by your Redis
provider. The application defaults `REDIS_PORT` to `19567`, `REDIS_USERNAME` to
`default`, and `REDIS_SSL_ENABLED` to `false`; `REDIS_HOST` and
`REDIS_PASSWORD` must be set. For a local Redis instance, set its password to
match `REDIS_PASSWORD`.

All database, JWT, AI-provider, Cloudinary, and Redis properties above are
required by the current application configuration. Keep real credentials out of
source control. `JWT_SECRET_KEY` must contain at least 32 bytes; changing it
invalidates existing access tokens.

PowerShell uses `$env:NAME="value"` in place of `export NAME="value"`. Set the
same variables in the terminal that will start Gradle.

## Build, test, and run

```bash
./gradlew test
./gradlew bootRun
```

The API is served under `http://localhost:8080/api/v1`. For example, submit a
signup request with a JSON body:

```bash
curl -X POST http://localhost:8080/api/v1/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"username":"example","password":"replace-with-a-password"}'
```

See the [API reference](API.md) for all endpoints and payloads.

## Tests

Unit tests do not require PostgreSQL. Repository tests using the `test` profile
connect to `jdbc:postgresql://localhost:5432/notemind_ai_test` by default. You
can override the test connection with `TEST_DB_URL`, `TEST_DB_USERNAME`, and
`TEST_DB_PASSWORD`. Create a separate test database before running those tests;
never point the test profile at a database containing data you need to keep.

Run one unit test class without running the database-backed tests:

```bash
./gradlew test --tests 'com.dhaliwal.notemind.security.refresh.RefreshTokenServiceTest'
```

## Docker

The repository Dockerfile builds the application image:

```bash
docker build -t notemind-api .
```

PostgreSQL and Redis are not included in the image. Provide them separately and
pass the same application environment variables when starting the container.
Database and Redis hosts must be reachable from inside the container; `localhost`
inside the container refers to the container itself. The project does not include
a Docker Compose file.
