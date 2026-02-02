# Contact App

A simple Contact Management API built with Express, TypeScript, and Mongoose.

## Features

- **Create Contact**: Add new contacts with names, email, and phone numbers.
- **Read Contact**: Get all contacts or a single contact by ID.
- **Update Contact**: Modify existing contact details.
- **Delete Contact**: Remove contacts from the database.

## Tech Stack

- **Backend**: Node.js, Express.js
- **Language**: TypeScript
- **Database**: MongoDB (via Mongoose)
- **Development**: ts-node-dev

## Project Structure

```text
/src
  /controllers - Request handlers
  /models      - Database schemas
  /routes      - API endpoints
  /utils       - Helper functions
  app.ts       - Express application setup
  server.ts    - Entry point
```

## Getting Started

### Prerequisites

- Node.js installed
- MongoDB instance running

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables in `.env`:
   ```env
   PORT=3000
   MONGO_URI=mongodb://localhost:27017/contact-app
   ```

### Running the App

```bash
npm run dev
```

## API Endpoints

- `GET /api/contacts` - Get all contacts
- `GET /api/contacts/:id` - Get contact by ID
- `POST /api/contacts` - Create a new contact
- `PATCH /api/contacts/:id` - Update a contact
- `DELETE /api/contacts/:id` - Delete a contact
