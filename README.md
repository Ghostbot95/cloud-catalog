# Enterprise Cloud Service Catalog

## Project overview

A Node.js web application built with Express. It provides a landing page for an enterprise cloud service catalog and two JSON API endpoints.

## Technologies

- Node.js
- Express
- HTML and CSS
- Git and GitHub
- Vercel

## Local port versus production port

Locally, the application uses port 8080 when the PORT environment variable is not defined. Running npm start executes server.js, and Express listens on localhost:8080. This fixed fallback makes local testing predictable and allows the landing page and API endpoints to be accessed through the same server. In production, Vercel manages application execution using its serverless function infrastructure. The platform provides the runtime environment and handles incoming requests, scaling, and routing, rather than requiring the developer to reserve a permanent machine port. The application reads process.env.PORT when available and otherwise falls back to 8080. Thus, one codebase supports both environments reliably.

## API endpoints

- GET /api/services
- GET /api/status

## Developer

Rohan Rajesh Tank
