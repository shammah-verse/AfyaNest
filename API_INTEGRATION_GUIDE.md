# API Integration Guide - AfyaNest Frontend

This guide documents all API endpoints the frontend expects and the request/response formats.

## Base URL Configuration
```env
VITE_API_URL=http://localhost:3000/api
```

All endpoints are relative to this base URL.

---

## Authentication Endpoints

### POST /auth/login
Login with email and password.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "securepassword"
}
```

**Response:**
```json
{
  "accessToken": "eyJhbGc...",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "CLIENT" | "SPECIALIST" | "ADMIN",
    "avatar": "url",
    "phone": "+1234567890",
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z"
  }
}
```

### POST /auth/register
Create a new account.

**Request:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "user@example.com",
  "password": "securepassword",
  "role": "CLIENT" | "SPECIALIST"
}
```

**Response:**
Same as login response.

---

## Care Request Endpoints

### POST /care-requests
Submit a new care request (all 3 steps combined).

**Request:**
```json
{
  "step1": {
    "patientName": "Jane Smith",
    "patientAge": 65,
    "medicalCondition": "Post-surgery recovery",
    "mobilityLevel": "PARTIALLY_MOBILE" | "FULLY_MOBILE" | "IMMOBILE"
  },
  "step2": {
    "serviceType": "HOMECARE" | "NURSING" | "ELDERLY_CARE",
    "startDate": "2024-02-01T00:00:00Z",
    "endDate": "2024-03-01T00:00:00Z",
    "requiredHoursPerDay": 8,
    "schedule": "WEEKDAYS" | "WEEKENDS" | "ALL_DAYS"
  },
  "step3": {
    "address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "phoneNumber": "+1234567890",
    "email": "contact@example.com"
  }
}
```

**Response:**
```json
{
  "id": "request-uuid",
  "clientId": "client-uuid",
  "step1": {...},
  "step2": {...},
  "step3": {...},
  "status": "PENDING",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### GET /care-requests
Fetch all care requests (for client or admin).

**Response:**
```json
[
  {
    "id": "request-uuid",
    "clientId": "client-uuid",
    ...
  }
]
```

---

## Specialist Endpoints

### POST /specialists/verify/documents
Upload verification documents (multipart/form-data).

**Request Headers:**
```
Content-Type: multipart/form-data
Authorization: Bearer {token}
```

**Form Fields:**
- `idDocument` (File): Government ID (PDF, JPEG, PNG, max 5MB)
- `licenseDocument` (File): Nursing License (PDF, JPEG, PNG, max 5MB)

**Response:**
```json
{
  "success": true,
  "message": "Documents submitted for verification"
}
```

### GET /specialists
Get all specialists (admin only).

**Response:**
```json
[
  {
    "id": "specialist-uuid",
    "email": "specialist@example.com",
    "firstName": "John",
    "lastName": "Specialist",
    "role": "SPECIALIST",
    "licenseNumber": "LIC123456",
    "specialization": "Nursing",
    "verificationStatus": "PENDING" | "APPROVED" | "REJECTED",
    "subscriptionStatus": "FREE" | "PREMIUM",
    "licenseDocumentUrl": "blob-data-url",
    "idDocumentUrl": "blob-data-url",
    "bio": "Experienced nurse",
    "yearsOfExperience": 10,
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z"
  }
]
```

### POST /specialists/{specialistId}/verify
Approve or reject specialist verification (admin only).

**Request:**
```json
{
  "approved": true | false,
  "reason": "optional rejection reason"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Specialist status updated"
}
```

---

## Job Endpoints

### GET /jobs
Fetch all available jobs.

**Response:**
```json
[
  {
    "id": "job-uuid",
    "careRequestId": "request-uuid",
    "title": "Post-Surgery Home Care Needed",
    "description": "Need experienced caregiver for 2-week recovery",
    "serviceType": "HOMECARE" | "NURSING" | "ELDERLY_CARE",
    "location": "123 Main St, New York, NY",
    "startDate": "2024-02-01T00:00:00Z",
    "endDate": "2024-03-01T00:00:00Z",
    "hourlyRate": 25.50,
    "status": "OPEN" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED",
    "applicants": [
      {
        "id": "application-uuid",
        "jobId": "job-uuid",
        "specialistId": "specialist-uuid",
        "status": "PENDING" | "ACCEPTED" | "REJECTED",
        "appliedAt": "2024-01-20T10:00:00Z"
      }
    ],
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
]
```

### POST /jobs/{jobId}/apply
Apply for a job (specialist only).

**Response:**
```json
{
  "success": true,
  "message": "Application submitted",
  "applicationId": "app-uuid"
}
```

---

## Admin Endpoints

### GET /admin/metrics
Get dashboard metrics.

**Response:**
```json
{
  "totalRequests": 42,
  "pendingRequests": 12,
  "agreedRequests": 8,
  "totalSpecialists": 25,
  "totalClients": 150,
  "thisMonthRequests": 15
}
```

### GET /admin/care-requests
Get all care requests with optional filtering.

**Query Parameters:**
- `status` (optional): "PENDING" | "NEGOTIATION" | "AGREED" | "POSTED"

**Response:**
```json
[
  {
    "id": "request-uuid",
    "clientId": "client-uuid",
    "step1": {...},
    "step2": {...},
    "step3": {...},
    "status": "PENDING",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
]
```

### PATCH /admin/care-requests/{requestId}
Update care request status (admin only).

**Request:**
```json
{
  "status": "NEGOTIATION" | "AGREED" | "POSTED"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Request status updated",
  "request": {...}
}
```

---

## Billing Endpoints

### POST /billing/checkout
Initialize Stripe checkout session (specialist only).

**Request:**
```json
{
  "priceId": "price_monthly_premium"
}
```

**Response:**
```json
{
  "checkoutUrl": "https://checkout.stripe.com/pay/cs_live_...",
  "sessionId": "cs_live_..."
}
```

### POST /billing/manage-subscription
Get Stripe billing portal URL (specialist only).

**Response:**
```json
{
  "portalUrl": "https://billing.stripe.com/b/aHU0Xl...",
  "success": true
}
```

---

## Error Response Format

All error responses follow this format:

```json
{
  "success": false,
  "error": "Error message",
  "message": "Human-readable error message"
}
```

**HTTP Status Codes:**
- `400`: Bad Request (validation error)
- `401`: Unauthorized (invalid/missing token)
- `403`: Forbidden (insufficient permissions)
- `404`: Not Found (resource doesn't exist)
- `500`: Internal Server Error

---

## Authorization

All protected endpoints require:

**Request Header:**
```
Authorization: Bearer {accessToken}
```

The frontend automatically injects this via the Axios interceptor in `src/services/api.ts`.

---

## CORS Configuration

Ensure your backend allows requests from:
- Development: `http://localhost:5173`
- Production: `your-production-domain.com`

**Headers to allow:**
```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
```

---

## Rate Limiting Recommendations

- Login/Register: 5 requests per minute per IP
- General endpoints: 100 requests per minute per user
- File uploads: 10 requests per minute per user

---

## Testing the Integration

1. Start the frontend: `npm run dev`
2. Configure `VITE_API_URL` in `.env`
3. Use Postman or Thunder Client to test endpoints
4. Verify JWT tokens are being injected correctly
5. Test role-based access control

---

## Common Issues

### 401 Unauthorized
- Token expired: Frontend will redirect to login
- Invalid token: Check JWT signing algorithm
- Missing Authorization header: Verify interceptor is working

### 404 Not Found
- Endpoint doesn't exist: Verify URL matches exactly
- Resource deleted: User may have deleted it

### 400 Bad Request
- Invalid request body: Check JSON structure
- Missing required fields: Verify all required fields are present

### CORS Error
- Backend not allowing origin: Add frontend URL to CORS whitelist
- Preflight request failing: Ensure OPTIONS method is allowed
