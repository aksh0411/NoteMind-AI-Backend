# Contributing

Thanks for considering a contribution. Keep changes focused, follow the
conventions already used in the codebase, and update the relevant documentation
when behavior or configuration changes.

## Set up the project

1. Fork or clone this repository.
2. Use JDK 21 and follow the [setup guide](SETUP.md) to configure PostgreSQL,
   Redis, and the required environment variables.
3. Create a focused branch from `main`, for example:

   ```bash
   git switch -c fix/describe-the-change
   ```

## Make and verify changes

- Keep Java formatting and naming consistent with nearby code.
- Add or update focused tests for behavior you change.
- Do not commit credentials, local configuration, build output, or user data.
- Update the API or setup documentation when routes, payloads, or configuration
  change.
- Run the relevant tests before opening a pull request:

  ```bash
  ./gradlew test
  ```

  Repository tests use the separate PostgreSQL test database described in the
  [setup guide](SETUP.md).

## Commits and pull requests

Use a clear Conventional Commit-style message, such as:

```text
fix(auth): persist refresh token revocation
docs(setup): clarify Redis configuration
```

Push your branch and open a pull request against `main`. Describe the problem,
the change, and the tests you ran. Call out any changes to API behavior or
deployment configuration.

## Reporting security issues

Do not post unpatched vulnerability details in a public issue. See
[Security](SECURITY.md) for private reporting guidance.
