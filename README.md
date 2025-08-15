# My Express API Starter

Minimal Express starter with MVC structure, validation (Joi), centralized error handling, security headers (helmet), logging (morgan), and CORS.

## Quick start
```bash
# 1) Extract the zip or clone
cd my-express-api-starter
cp .env.example .env

# 2) Install deps
npm install

# 3) Run in dev
npm run dev
# or production
npm start
```

## API
- `GET /health` - health check
- `GET /api/v1/users` - list users (mock)
- `POST /api/v1/users` - create user (Joi validated)

## Project structure
```
src/
  app.js
  config/
    index.js
  controllers/
    user.controller.js
  middlewares/
    errorHandler.js
    notFound.js
    validate.js
  routes/
    index.js
    user.routes.js
  utils/
    ApiResponse.js
  validators/
    user.validator.js
server.js
.env.example
package.json
```
