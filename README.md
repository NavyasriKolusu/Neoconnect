# NeoConnect

A comprehensive staff feedback and complaint management platform built with Next.js, Express.js, and MongoDB.

## Features

- **Complaint Submission**: Staff can submit complaints with categories, departments, locations, and severity levels
- **Case Management**: Secretariat assigns cases to Case Managers, who update status and add notes
- **Poll System**: Secretariat creates polls for staff voting with real-time results
- **Public Hub**: Quarterly digest, impact tracking, and minutes archive
- **Analytics Dashboard**: Charts showing complaints by department and category
- **Authentication**: JWT-based authentication with role-based access (Admin, Staff, Case Manager, Secretariat)

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, Tailwind CSS, shadcn/ui
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT

## Project Structure

```
neoconnect/
├── frontend/ (Next.js)
│   ├── app/
│   │   ├── page.tsx (dashboard)
│   │   ├── submit/page.tsx (complaint form)
│   │   ├── cases/page.tsx (case list)
│   │   ├── polls/page.tsx (poll voting)
│   │   └── hub/page.tsx (public hub)
│   ├── components/ (UI components)
│   └── services/api.ts
├── backend/ (Node.js + Express)
│   ├── models/
│   │   ├── Case.js
│   │   ├── Poll.js
│   │   └── User.js
│   ├── routes/
│   │   ├── cases.js
│   │   ├── polls.js
│   │   └── auth.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   └── .env.example
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file with your MongoDB URI and JWT secret.

5. Start the backend server:
   ```bash
   npm start
   ```

   The server will run on `http://localhost:5000`.

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   The frontend will run on `http://localhost:3000`.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user info

### Cases
- `POST /api/cases/create` - Create a new complaint
- `GET /api/cases` - Get all cases (filtered by role)
- `PUT /api/cases/:id` - Update case status/notes

### Polls
- `GET /api/polls` - Get all polls
- `POST /api/polls` - Create a new poll (Secretariat only)
- `POST /api/polls/vote` - Vote on a poll

## Example API Calls

### Register a new user
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "Staff",
    "department": "IT"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Create a complaint
```bash
curl -X POST http://localhost:5000/api/cases/create \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "category": "Facilities",
    "department": "HR",
    "location": "Floor 5",
    "severity": "Medium",
    "description": "Broken chair in meeting room",
    "anonymous": false
  }'
```

### Get cases
```bash
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  http://localhost:5000/api/cases
```

## Deployment

### Frontend (Vercel)
1. Push the frontend code to GitHub
2. Connect your repository to Vercel
3. Deploy with default settings

### Backend (Render)
1. Push the backend code to GitHub
2. Connect your repository to Render
3. Set environment variables in Render dashboard
4. Deploy as a Node.js web service

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.