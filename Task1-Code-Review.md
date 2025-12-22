# Task 1 Code Review of Main branch

## What is done well

### Backend

There is a clear separation between the controllers and the service layer, which contains most of the business logic.

`formatGames()` reshapes the JSON into a simpler structure that the frontend expects, which helps keep the UI cleaner.

There is a global handler for centralized error handling.

### Frontend

The code is well structured, with routing kept in a separate file and pages organized.

Each page has its own SCSS file, which makes styles easier to maintain.

`Games.tsx` uses a defined interface, which helps avoid guessing at object shapes.

`GamesService.ts` keeps API calls out of the UI.

Jest is set up, so adding tests later is straightforward.

## What I would change

### Backend

Replace field injection with constructor injection instead of using `@Autowired` on fields to improve testability.

`GamesControllerImpl.java` performs manual JSON serialization instead of using Spring's built-in serialization.

Required configuration such as the API key should be validated earlier and fail fast. This was partially addressed by moving the API key to an environment variable and documenting it in the README.

The parameters used in the API call (season and team ID) are hard-coded and not dynamic.

### Frontend

There are no loading or error states, so the user doesn't know what is happening when data is being fetched.

The `apiHost` variable in `GamesService.ts` is hard-coded, which makes running the app in different setups more difficult.

`Games.tsx` uses array indexes as React keys during mapping, which can cause render issues.

Images on the `Games.tsx` page do not have `alt` tags.

## Code smells or problematic implementations

### Backend

`GamesServiceImpl.java` uses a static `RestTemplate` without configuring the connect or read timeouts, which can cause requests to hang and makes testing harder.

The global error handler always returns a 500 response, which hides the cause of the error from the UI.

CORS configuration is hard-coded, which can cause setup issues in different environments.

### Frontend

`GamesService.ts` assumes all requests are valid and successful.

Error handling is done only with `console.error` and is not handled in the UI.

There is no caching setup, but the API has strict limits.

The data is limited to a single season.

## Update to fix identified issue

### Backend

Updated the HTTP client configuration to prevent requests from hanging and to make the service easier to work with.

### Frontend

Added loading and error states to `Games.tsx` for a cleaner user experience.

Updated the API service, `GamesService.ts`, to validate HTTP responses before attempting to parse JSON.

Added `alt` attribute to images on `Games.tsx` for improved accessibility.