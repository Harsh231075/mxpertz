# Hospital Management System API Documentation (Simplified)

## 🚀 Base URL
```
http://localhost:8000/api
```

## 📋 Authentication Endpoints

### POST `/auth/register`
Register a new user (creates Patient/Doctor profile automatically)

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "patient" // or "doctor"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "patient"
  }
}
```

### POST `/auth/login`
Login user

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "patient"
  }
}
```

### GET `/auth/verify`
Verify JWT token (requires Authorization header)

**Headers:**
```
Authorization: Bearer jwt_token_here
```

**Response:**
```json
{
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "patient"
  }
}
```

---

## 👤 Patient Endpoints

All patient endpoints require authentication.

### GET `/patient/profile`
Get patient profile

**Response:**
```json
{
  "success": true,
  "patient": {
    "user": {
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+1234567890",
      "role": "patient"
    },
    "dateOfBirth": "1990-01-01T00:00:00.000Z",
    "gender": "male",
    "bloodType": "O+",
    "address": {
      "street": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001",
      "country": "India"
    },
    "phone": "+1234567890",
    "height": 175,
    "weight": 70,
    "allergies": ["Penicillin", "Shellfish"]
  }
}
```

### PUT `/patient/profile`
Update patient profile (single API for all updates)

**Request Body:**
```json
{
  "dateOfBirth": "1990-01-01",
  "gender": "male",
  "bloodType": "O+",
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001"
  },
  "phone": "+1234567890",
  "height": 175,
  "weight": 70,
  "allergies": ["Penicillin", "Shellfish"]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Patient profile updated successfully",
  "patient": { /* updated patient object */ }
}
```

### GET `/patient/appointments`
Get patient's appointments

**Response:**
```json
{
  "success": true,
  "appointments": [
    {
      "date": "2024-01-15T10:00:00.000Z",
      "time": "10:00 AM",
      "status": "scheduled",
      "doctor": {
        "user": {
          "name": "Dr. Smith",
          "email": "dr.smith@hospital.com"
        },
        "specialization": "Cardiology",
        "consultationFee": 1000
      }
    }
  ]
}
```

---

## 👨‍⚕️ Doctor Endpoints

### GET `/doctor/all`
Get all doctors (public endpoint)

**Query Parameters:**
- `specialization` (optional): Filter by specialization
- `limit` (optional): Number of results (default: 10)
- `page` (optional): Page number (default: 1)

**Response:**
```json
{
  "success": true,
  "doctors": [
    {
      "user": {
        "name": "Dr. Smith",
        "email": "dr.smith@hospital.com"
      },
      "specialization": "Cardiology",
      "experience": 10,
      "consultationFee": 1000,
      "bio": "Experienced cardiologist..."
    }
  ],
  "pagination": {
    "current": 1,
    "pages": 5,
    "total": 50
  }
}
```

### GET `/doctor/profile`
Get doctor profile (requires authentication)

**Response:**
```json
{
  "success": true,
  "doctor": {
    "user": {
      "name": "Dr. Smith",
      "email": "dr.smith@hospital.com",
      "phone": "+1234567890",
      "role": "doctor"
    },
    "specialization": "Cardiology",
    "experience": 10,
    "consultationFee": 1000,
    "address": {
      "street": "456 Medical Center",
      "city": "Mumbai",
      "state": "Maharashtra",
      "zipCode": "400001",
      "country": "India"
    },
    "phone": "+1234567890",
    "bio": "Experienced cardiologist with 10 years of practice"
  }
}
```

### PUT `/doctor/profile`
Update doctor profile (single API for all updates)

**Request Body:**
```json
{
  "specialization": "Cardiology",
  "experience": 10,
  "consultationFee": 1000,
  "address": {
    "street": "456 Medical Center",
    "city": "Mumbai",
    "state": "Maharashtra",
    "zipCode": "400001"
  },
  "phone": "+1234567890",
  "bio": "Experienced cardiologist with 10 years of practice"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Doctor profile updated successfully",
  "doctor": { /* updated doctor object */ }
}
```

### GET `/doctor/appointments`
Get doctor's appointments

**Response:**
```json
{
  "success": true,
  "appointments": [
    {
      "date": "2024-01-15T10:00:00.000Z",
      "time": "10:00 AM",
      "status": "scheduled",
      "patient": {
        "user": {
          "name": "John Doe",
          "email": "john@example.com",
          "phone": "+1234567890"
        },
        "dateOfBirth": "1990-01-01T00:00:00.000Z",
        "gender": "male",
        "bloodType": "O+"
      }
    }
  ]
}
```

---

## 🔐 Authentication Headers

For protected endpoints, include the JWT token in the Authorization header:

```
Authorization: Bearer your_jwt_token_here
```

---

## 📝 Error Responses

All endpoints return consistent error responses:

```json
{
  "message": "Error description",
  "error": "Detailed error message"
}
```

Common HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

---

## 🚀 Getting Started

1. **Start the server:**
   ```bash
   cd backend
   npm start
   ```

2. **Register a user:**
   ```bash
   curl -X POST http://localhost:8000/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{"name":"John Doe","email":"john@example.com","password":"password123","role":"patient"}'
   ```

3. **Login:**
   ```bash
   curl -X POST http://localhost:8000/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"john@example.com","password":"password123"}'
   ```

4. **Update profile:**
   ```bash
   curl -X PUT http://localhost:8000/api/patient/profile \
     -H "Content-Type: application/json" \
     -H "Authorization: Bearer your_token_here" \
     -d '{"dateOfBirth":"1990-01-01","gender":"male","bloodType":"O+","height":175,"weight":70}'
   ```

---

## ✨ Simplified Features

- **Single Profile Update API**: One endpoint to update all profile fields
- **Basic Information Only**: Essential fields for both patients and doctors
- **Clean Structure**: Removed complex nested objects and unnecessary endpoints
- **Easy Integration**: Simple request/response format for frontend integration
