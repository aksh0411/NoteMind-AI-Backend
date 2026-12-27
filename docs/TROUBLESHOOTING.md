# Troubleshooting

## Application does not start

Check that JDK 21 is installed and selected:

```bash
java -version
./gradlew --version
```

The application requires database, JWT, AI-provider, Cloudinary, and Redis
configuration. Review the [setup guide](SETUP.md) and check that each required
environment variable is available in the terminal launching Gradle. Do not
paste credentials into issue reports or logs.

## PostgreSQL connection errors

Confirm PostgreSQL is running, the database exists, and the connection settings
match the running instance:

```bash
psql -h localhost -p 5432 -U postgres -d notemind_ai -c 'SELECT version();'
```

Adjust the host, port, user, and database name to match your local setup. The
application uses a JDBC URL in `DB_URL`; `psql` uses separate connection
options. Verify `DB_USERNAME` and `DB_PASSWORD` separately if authentication
fails.

## Redis connection errors

Verify that `REDIS_HOST`, `REDIS_PORT`, `REDIS_USERNAME`, and `REDIS_PASSWORD`
match the Redis service. Use `REDIS_SSL_ENABLED=true` only when the endpoint
requires TLS. A local Redis server commonly uses port `6379`; the application
configuration defaults to port `19567`.

## AI or image operations fail

- Check that both `GOOGLE_API_KEY` and `OPENROUTER_API_KEY` are configured and
  valid.
- Check provider account status, quota, and network access when AI generation
  fails.
- Check all three Cloudinary settings (`CLOUD_NAME_CLOUDINARY`,
  `CLOUD_API_KEY_CLOUDINARY`, and `CLOUD_API_SECRET_CLOUDINARY`) when image
  uploads fail.
- Multipart requests are limited to 10 MB by the application configuration.

## Authentication returns 401

Protected endpoints require an unexpired access token:

```http
Authorization: Bearer <jwtToken>
```

Use `/auth/login` to obtain a new token pair, or exchange a valid refresh token
at `/auth/refresh-token`. Refresh tokens rotate on use, so store the new refresh
token returned by the response. A signing-key change invalidates existing
access tokens.

## Tests fail to connect to the database

Repository tests use the `test` profile and connect to
`jdbc:postgresql://localhost:5432/notemind_ai_test` by default. Start PostgreSQL
and create that separate test database, or set `TEST_DB_URL`,
`TEST_DB_USERNAME`, and `TEST_DB_PASSWORD`. Do not point test settings at a
database with data you need to preserve.

Most service tests use mocks and do not require a database. Run an individual
unit test class with:

```bash
./gradlew test --tests 'com.dhaliwal.notemind.security.refresh.RefreshTokenServiceTest'
```

## Gradle dependency or build errors

The Gradle wrapper downloads the configured Gradle distribution and project
dependencies. Check network access to the configured repositories, then retry:

```bash
./gradlew clean test
```

If Gradle reports that Java 21 is unavailable, install JDK 21 and ensure Gradle
uses it. Avoid changing the Gradle wrapper version as a troubleshooting step
unless the project maintainers intend to upgrade it.

## Debugging

Review the application console and Gradle test reports in
`build/reports/tests/test/`. You can enable application package logging with:

```bash
export LOGGING_LEVEL_COM_DHALIWAL_NOTEMIND=DEBUG
./gradlew bootRun
```

Debug logs can contain user or request data. Review and redact logs before
sharing them. This application does not currently expose a Spring Boot Actuator
health endpoint.
