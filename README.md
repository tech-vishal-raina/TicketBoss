# TicketBoss - Event Ticketing API

A high-performance event ticketing API with optimistic concurrency control for real-time seat reservations.

## Features

- **Optimistic Concurrency Control**: Prevents over-selling with version-based locking
- **Real-time Seat Management**: Instant accept/deny responses for reservations
- **Modular Architecture**: Clean separation of concerns with proper folder structure
- **Design Patterns**: Singleton, Strategy, and Builder patterns implemented
- **Input Validation**: Comprehensive request validation with detailed error messages
- **Error Handling**: Centralized error handling with appropriate HTTP status codes

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ticketboss-api
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
# Edit the .env file with your configuration
# The .env file is already created with default values
```

4. Start the application:
```bash
# Development mode
npm run dev

# Production mode
npm start
```

The server will start on port 3000 (or the port specified in your .env file).

## API Documentation

### Base URL
```
http://localhost:3000
```

### Endpoints

#### 1. Create Reservation
**POST** `/reservations`

Creates a new seat reservation.

**Request Body:**
```json
{
  "partnerId": "abc-corp",
  "seats": 3
}
```

**Response (201 Created):**
```json
{
  "reservationId": "uuid-generated-id",
  "seats": 3,
  "status": "confirmed"
}
```

**Error Responses:**
- `400 Bad Request`: Invalid input (seats ≤ 0 or > 10)
- `409 Conflict`: Not enough seats available

#### 2. Cancel Reservation
**DELETE** `/reservations/:reservationId`

Cancels an existing reservation and returns seats to the pool.

**Response (204 No Content):**
Empty response body

**Error Responses:**
- `404 Not Found`: Reservation not found or already cancelled

#### 3. Get All Reservations
**GET** `/reservations`

Retrieves all reservations for the event.

**Response (200 OK):**
```json
{
  "eventId": "node-meetup-2025",
  "reservations": [
    {
      "reservationId": "uuid-generated-id",
      "eventId": "node-meetup-2025",
      "partnerId": "abc-corp",
      "seats": 3,
      "status": "confirmed",
      "createdAt": "2025-02-10T00:00:00.000Z"
    }
  ]
}
```

#### 4. Get Event Summary
**GET** `/event-summary`

Retrieves current event statistics.

**Response (200 OK):**
```json
{
  "eventId": "node-meetup-2025",
  "name": "Node.js Meet-up",
  "totalSeats": 500,
  "availableSeats": 42,
  "reservationCount": 458,
  "version": 14
}
```

## Technical Decisions

### Architecture
- **Modular Design**: Separated into models, services, controllers, middleware, and routes
- **Dependency Injection**: Services are injected into controllers for better testability
- **Layered Architecture**: Clear separation between business logic and data access

### Database
- **SQLite**: Chosen for simplicity and zero-configuration setup (ideal for assignment scale)
- **Note**: For production, PostgreSQL or MySQL would be recommended for better concurrency and scalability
- **Optimistic Concurrency Control**: Version-based locking prevents race conditions
- **Automatic Seeding**: Event data is automatically created on first startup

### Design Patterns Implemented

#### Singleton Pattern
- `DatabaseSingleton`: Ensures only one database connection exists
- Thread-safe implementation with lazy initialization

#### Strategy Pattern
- `ValidationStrategy`: Pluggable validation for different data types
- `ReservationValidationStrategy`: Specific validation for reservation requests
- `EventIdValidationStrategy`: Validation for event identifiers

#### Builder Pattern
- `ResponseBuilder`: Flexible response construction for consistent API responses

### Error Handling
- **Centralized Error Handler**: Consistent error responses across all endpoints
- **Appropriate HTTP Status Codes**: Proper use of REST status codes
- **Detailed Error Messages**: Helpful debugging information while maintaining security

## Project Structure

```
ticketboss-api/
├── src/
│   ├── config/
│   │   └── database.js          # Database connection (Singleton)
│   ├── controllers/
│   │   └── reservationController.js  # Request handlers
│   ├── middleware/
│   │   └── errorHandler.js      # Error handling middleware
│   ├── models/
│   │   ├── Event.js             # Event data model
│   │   └── Reservation.js       # Reservation data model
│   ├── routes/
│   │   └── reservationRoutes.js # API routes
│   ├── services/
│   │   ├── EventService.js      # Event business logic
│   │   ├── ReservationService.js # Reservation business logic
│   │   └── ValidationStrategy.js # Validation strategies
│   ├── utils/
│   │   └── responseBuilder.js   # Response builder (Builder pattern)
│   └── app.js                   # Main application file
├── .env                         # Environment variables
├── .gitignore                   # Git ignore file
├── package.json                 # Dependencies and scripts
└── README.md                    # This file
```

