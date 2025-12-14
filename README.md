# FrootFast Backend API

## Setup Guide

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Installation

1. **Clone and Install Dependencies**
```bash
cd backend
npm install
```

2. **Environment Setup**
Create `.env` file:
```
PORT=5000
JWT_SECRET=your_jwt_secret_key
MONGO_URL=mongodb://127.0.0.1:27017/frootfast
```

3. **Initialize SuperAdmin**
```bash
npm run setup
```
This creates superadmin with:
- Email: `superadmin@frootfast.com`
- Password: `SuperAdmin@123`

4. **Start Server**
```bash
npm run dev
```

## API Endpoints

### Authentication

#### Login
- **POST** `/api/login`
- **Body:**
```json
{
    "email": "",
    "password": ""
}
```

#### Logout
- **POST** `/api/logout`
- **Auth:** Required

### User Management

#### Create User (SuperAdmin Only)
- **POST** `/api/register`
- **Auth:** Required (SuperAdmin)
- **Body:**
```json
{
    "name": "Admin User",
    "email": "admin@example.com",
    "mobileNumber": "9876543210",
    "password": "Admin@123",
    "role": "admin",
    "outletId": "outlet_id_here"
}
```

#### Get All Users
- **GET** `/api/user`
- **Auth:** Required

#### Get User by ID
- **GET** `/api/user/:id`
- **Auth:** Required

#### Update User
- **PUT** `/api/user/:id`
- **Auth:** Required
- **Body:**
```json
{
    "name": "Updated Name",
    "email": "updated@example.com",
    "mobileNumber": "9876543211",
    "role": "admin",
    "outletId": "outlet_id_here",
    "status": true
}
```

#### Delete User
- **DELETE** `/api/user/:id`
- **Auth:** Required

### Outlet Management

#### Create Outlet
- **POST** `/api/outlet`
- **Auth:** Required
- **Body:**
```json
{
    "name": "Downtown Store",
    "city": "New York"
}
```

#### Get All Outlets
- **GET** `/api/outlet`
- **Auth:** Required

#### Get Outlet by ID
- **GET** `/api/outlet/:id`
- **Auth:** Required

#### Update Outlet
- **PUT** `/api/outlet/:id`
- **Auth:** Required
- **Body:**
```json
{
    "name": "Updated Store Name",
    "city": "Updated City"
}
```

#### Delete Outlet
- **DELETE** `/api/outlet/:id`
- **Auth:** Required

### Event Management

#### Create Event (Public)
- **POST** `/api/event`
- **Auth:** Not Required
- **Body:**
```json
{
    "name": "John Doe",
    "email": "john@example.com",
    "feedback": "Great service!",
    "greetings": "Happy New Year!" // Optional
}
```

#### Get All Events
- **GET** `/api/event`
- **Auth:** Required

## Authentication

All protected endpoints require Bearer token in header:
```
Authorization: Bearer <your_jwt_token>
```

## User Roles

- **SuperAdmin**: Can create users, manage all resources (only one allowed)
- **Admin**: Can manage outlets and events (mapped to specific outlet)

## Logging

- **Application Logs**: `logs/application-YYYY-MM-DD.log`
- **Access Logs**: `logs/access-YYYY-MM-DD.log`
- **Log Rotation**: Daily with 14-day retention

## File Upload

Static files served from `/uploads` directory with 20MB limit supporting:
- Images (jpeg, png, jpg, webp)
- Excel files
- CSV files
- ZIP files

## Error Handling

All endpoints return consistent error format:
```json
{
    "error": "Error message"
}
```

## Success Response Format

```json
{
    "status": true,
    "message": "Success message",
    "data": {}
}
```