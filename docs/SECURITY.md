# Security

This page describes the security behavior currently implemented by the backend.
Deployment controls such as HTTPS termination, network restrictions, and secret
storage must also be configured in the hosting environment.

## Authentication

- Passwords are encoded with Spring Security's `BCryptPasswordEncoder`.
- Access tokens are signed JWTs with a one-hour lifetime. The configured
  `JWT_SECRET_KEY` is used as the HMAC signing key and must be at least 256 bits
  (32 bytes).
- Refresh tokens are opaque random values, valid for 30 days, and rotated when
  exchanged. Only a SHA-256 hash of each refresh token is stored in PostgreSQL.
  Logout revokes the supplied refresh token.
- `/auth/**` is public. All other API routes require a valid access token in the
  `Authorization: Bearer <jwtToken>` header.
- The API is stateless and disables CSRF protection in its Spring Security
  configuration.

Changing the JWT signing key invalidates all existing access tokens. Keep the
key and all database, AI-provider, Redis, and Cloudinary credentials out of
source control. Use your deployment platform's secret manager or environment
configuration, and rotate any credential that has been committed or exposed.

## Authorization and data

Application services scope notes, folders, and related records to the
authenticated user. Keep authorization checks in place when adding endpoints or
data access methods; do not rely on a client-supplied user ID.

Use the existing repositories and parameterized JPA queries for database access.
Validate incoming data at API boundaries where validation constraints are
defined. Do not log passwords, access tokens, refresh tokens, or provider
credentials.

Uploaded images are sent to Cloudinary. Configure the Cloudinary account and
restrict upload behavior appropriately for your deployment. The API limits
multipart requests to 10 MB.

## Deployment notes

- Serve production traffic over HTTPS, typically through a trusted reverse
  proxy or platform ingress. The application does not configure TLS itself.
- Review network access to PostgreSQL, Redis, and the API; do not expose service
  ports publicly unless required.
- Spring Security does not define application-specific CORS origins, and this
  repository does not implement rate limiting. Configure these controls at the
  appropriate application or edge layer for your deployment.
- The current JPA configuration uses `spring.jpa.hibernate.ddl-auto=update`.
  Review database schema-management and migration practices before production
  deployment.
- Keep dependencies and runtime images updated, and monitor provider and
  database credentials for rotation.

## Reporting a vulnerability

Please avoid publishing details of an unpatched vulnerability in a public issue.
Use GitHub's private vulnerability reporting for this repository if it is
enabled; otherwise contact the maintainers privately.
