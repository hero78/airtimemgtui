# AirTimeUI Angular Project

## Overview

AirTimeUI is a modular Angular application designed with best practices inspired by the [openMF/web-app](https://github.com/openMF/web-app) architecture. It features a clean separation of concerns using core, shared, and feature modules. The project includes:

- **Login UI**: Secure login form with API integration.
- **Dashboard UI**: Protected dashboard displaying user information after login.
- **Authentication**: AuthService, AuthGuard, and HTTP interceptor for session management.
- **Routing**: Lazy-loaded feature modules for login and dashboard.

## Project Structure

```
src/
  app/
    core/         # Singleton services, guards, interceptors
    shared/       # Reusable components, directives, pipes
    features/
      login/      # Login UI module and components
      dashboard/  # Dashboard UI module and components
    app.module.ts
    app-routing.module.ts
    app.component.ts
  assets/
  environments/
  index.html
  main.ts
  polyfills.ts
  styles.css
```

## Login API

- **Endpoint**: `POST http://localhost:8080/login`
- **Request Body**:
  ```json
  { "username": "user", "password": "password" }
  ```
- **Response Example**:
  ```json
  { "id": 1, "username": "user", "roles": [ { "id": 1, "name": "ROLE_USER" } ] }
  ```
- **Session**: Uses cookies (JSESSIONID) for authentication.

## Prerequisites

- Node.js (v18+ recommended)
- npm (v9+ recommended)
- Angular CLI (`npm install -g @angular/cli`)

## Setup & Run

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   > **Note:** The Angular CLI requires Node.js v18.13 or higher. If you see a version error, please update Node.js from [nodejs.org](https://nodejs.org/).
   ```bash
   npm start
   ```
   The app will be available at [http://localhost:4200](http://localhost:4200).

3. **Login**
   - Use the login form at `/login`.
   - The backend API must be running at `http://localhost:8080` and support the `/login` endpoint as described above.

4. **Dashboard**
   - Upon successful login, you will be redirected to `/dashboard`.
   - The dashboard displays the logged-in user's information and roles.

## Testing

To run unit tests:
```bash
npm test
```

## Linting

To run lint checks:
```bash
npm run lint
```

## Build for Production

To build the app for production:
```bash
npm run build
```

## Notes
- Ensure CORS and cookie/session support are enabled on your backend for local development.
- The project is structured for scalability and maintainability, following Angular best practices.

---

For any issues, please refer to the Angular documentation or openMF/web-app for architectural guidance.
