# ionic-React-api — API testing and single-user view

Ionic React (Vite + Capacitor) application showcasing:

- Integrated user data retrieval using a public dummy API.
- Displaying a list of users.
- Viewing a single user’s details.

Goal: “Integrated user data retrieval using a dummy API” and a detail page for an individual user.

## Features

- “Get Users” button to fetch users from a dummy API.
- Interactive user list.
- Navigation to a user detail page.
- Loading and error state handling.
- Web, Android, and iOS support via Capacitor.
- Unit tests (Vitest + Testing Library) and E2E tests (Cypress).

## Tech Stack

- TypeScript 5
- React 19 + React Router 5
- Ionic React 8
- Vite 5
- Capacitor 7
- Vitest, @testing-library/react, Cypress 13
- ESLint 9

## API

Dummy API: https://dummyjson.com

Relevant endpoints:

- List: GET https://dummyjson.com/users
- Detail: GET https://dummyjson.com/users/:id

Example detail request:

- GET https://dummyjson.com/users/1

## Prerequisites

- Node.js and npm installed
- Optional (mobile builds):
    - Android: Android Studio + SDK
    - iOS: Xcode (macOS)

## Installation

```shell script
# Clone the repository
git clone <repo-url>
cd ionic-readt-api/ionic-api

# Install dependencies
npm install
```

## Run (web)

```shell script
ionic serve
```

The app will be available on the URL printed in the terminal (commonly http://localhost:8100).

## Usage (web)

1) Open the app locally.
2) Click “Get Users” to fetch and display the users list.
3) Click a user to open the detail view.
4) You can also navigate directly to /users/:id (e.g., /users/1).

## Tests

- Unit tests (Vitest + Testing Library):

```shell script
npm run test
# or:
npx vitest
```

- End-to-end tests (Cypress):

```shell script
# Interactive UI
npx cypress open

# Headless
npx cypress run
```

If your E2E tests hit the local app, ensure the app is running.

## Linting

```shell script
npm run lint
# or:
npx eslint .
```

## Build (web)

```shell script
npm run build
npm run preview
```

The production build is generated in the `dist/` folder.

## Capacitor (Android/iOS)

Add a platform:

```shell script
npx cap add android
npx cap add ios
```

Sync after a build:

```shell script
npm run build
npx cap copy
npx cap sync
```

Open in the native IDE:

```shell script
npx cap open android
npx cap open ios
```

Then run on an emulator/device from Android Studio or Xcode.

## Project structure (summary)

- public/ — Static assets
- src/ — Pages, components, styles, Ionic theme
- cypress/ — E2E tests
- capacitor.config.ts — Capacitor configuration
- vite.config.ts — Vite configuration
- eslint.config.js — ESLint configuration

## Troubleshooting

- After adding plugins or changing native config:
    - `npx cap sync`
    - Rebuild and run from Android Studio/Xcode
- If Ionic styles don’t apply, verify theme imports and stylesheet cascade.

## Useful scripts

- Start (web): `ionic serve`
- Build: `npm run build`
- Preview: `npm run preview`
- Tests: `npm run test`
- Lint: `npm run lint`

## License

Add your license here (MIT, Apache-2.0, etc.).

## Contributing

Contributions are welcome:

- Fork → feature branch → Pull Request
- Describe your changes and how to test them.

For questions or bugs, please open an issue.