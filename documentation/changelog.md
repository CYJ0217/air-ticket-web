# ChangeLog

## Backend Architecture & Maintainability Improvements
- Moved business logic from controllers into service files to keep controllers simpler.
- Reduced controller responsibility by delegating data processing and validation logic to service files.
- Centralized configuration values using environment files (e.g. env.dev) to eliminate hardcoded URLs and secrets.
- Removed duplicate backend logic by reusing shared service functions.

## Authentication & Authorization Improvements
- Implemented full JWT-based authentication for both users and admins.
- Added role-based authorization to restrict access to protected routes.
- Ensured admins can manage reservable items but cannot make reservations unless logged in as a regular user.
- Protected frontend routes (e.g. My Page, Reservation pages) to prevent access without login.

## Error Handling & Validation Improvements
- Standardized error handling across the application.
- Replaced alert-based error into unified message and toast message.
- Ensured all API endpoints return consistent JSON responses with appropriate HTTP status codes.

## Front-End Refactoring & Componentization
- Refactored large pages into reusable Svelte components to reduce duplicate code.
- Increased maintainability by reusing shared components instead of duplicating UI logic.

## UI / UX & Styling Improvements
- Improved layout and visual hierarchy for reservation and seat selection pages.
- Prepared UI structure for profile management (email/password updates).
- Replaced raw CSS with Tailwind CSS utility classes for more consistent and maintainable styling.
