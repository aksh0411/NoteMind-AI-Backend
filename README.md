# NoteMind AI Backend

NoteMind is a Java REST API for notes, folders, flashcards, and AI-generated
summaries, tags, and quizzes. It uses Spring Boot, PostgreSQL, Redis, JWT
authentication, and Cloudinary for note images.

## Features

- User signup and login with short-lived access tokens and rotating refresh tokens.
- Create, update, search, and organize notes; optionally attach an image.
- Generate note summaries, tags, flashcards, and quizzes using the configured AI
  providers.
- User-scoped folders and dashboard summaries.
- Redis-backed caching.

## Documentation

- [Setup and configuration](docs/SETUP.md)
- [API reference](docs/API.md)
- [Frontend integration guide](docs/NoteMind-Frontend-API.md)
- [Security notes](docs/SECURITY.md)
- [Troubleshooting](docs/TROUBLESHOOTING.md)
- [Contributing](docs/CONTRIBUTING.md)

## Requirements

- JDK 21
- PostgreSQL
- Redis
- Credentials for Google AI, OpenRouter, and Cloudinary

See the [setup guide](docs/SETUP.md) for the environment variables and service
configuration required to run the application.

## Build and run

From the repository root, configure the required environment variables, then run:

```bash
./gradlew test
./gradlew bootRun
```

The API base path is `http://localhost:8080/api/v1`. Authentication endpoints
are public; all other endpoints require an access token in the
`Authorization: Bearer <jwtToken>` header. See the [API reference](docs/API.md)
for routes, request formats, and response envelopes.

The repository includes a Dockerfile for building the application image. It does
not include a Docker Compose stack; PostgreSQL and Redis must be provided
separately.

## Tests

Unit tests can run without a database. Tests using the `test` profile connect to
PostgreSQL at `jdbc:postgresql://localhost:5432/notemind_ai_test` by default.
Override that connection with `TEST_DB_URL`, `TEST_DB_USERNAME`, and
`TEST_DB_PASSWORD`. Keep the test database separate from any development or
production database.
