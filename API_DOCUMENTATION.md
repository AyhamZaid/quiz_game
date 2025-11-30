# Backend API Endpoints Documentation

## Overview
This document describes the required backend API endpoints for the Orange Jordan Quiz Game.

## Endpoints

### 1. Save Quiz Result
**POST** `/api/save-result`

Saves a user's quiz result to the database.

**Request Body:**
```json
{
  "name": "أحمد محمد",
  "email": "ahmad@example.com",
  "phone": "0791234567",
  "score": 5,
  "profile": "⭐ خبير (Expert)",
  "date": "2025-11-30T12:35:10.000Z",
  "language": "ar"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Result saved successfully",
  "id": "user_result_id_123"
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Error message"
}
```

---

### 2. Get All Users (Admin)
**GET** `/api/users`

Retrieves all users' quiz results for the admin dashboard.

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Response:**
```json
{
  "success": true,
  "users": [
    {
      "id": "1",
      "name": "أحمد محمد",
      "email": "ahmad@example.com",
      "phone": "0791234567",
      "score": 5,
      "profile": "⭐ خبير",
      "date": "2025-11-30T12:35:10.000Z",
      "language": "ar"
    },
    {
      "id": "2",
      "name": "Sara Ali",
      "email": "sara@example.com",
      "phone": "0799876543",
      "score": 3,
      "profile": "🔥 مهتم",
      "date": "2025-11-30T11:20:00.000Z",
      "language": "en"
    }
  ],
  "total": 2
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Unauthorized"
}
```

---

### 3. Get User Results
**GET** `/api/user-results?email=<email>`

Retrieves quiz results for a specific user by email.

**Query Parameters:**
- `email` (required): User's email address

**Response:**
```json
{
  "success": true,
  "results": [
    {
      "id": "1",
      "score": 5,
      "profile": "⭐ خبير",
      "date": "2025-11-30T12:35:10.000Z",
      "language": "ar"
    },
    {
      "id": "2",
      "score": 3,
      "profile": "🔥 مهتم",
      "date": "2025-11-29T10:15:00.000Z",
      "language": "ar"
    }
  ],
  "user": {
    "name": "أحمد محمد",
    "email": "ahmad@example.com",
    "phone": "0791234567"
  },
  "total": 2
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "No results found"
}
```

---

## Database Schema

### Users Results Table

```sql
CREATE TABLE quiz_results (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  score INT NOT NULL,
  profile VARCHAR(100) NOT NULL,
  language VARCHAR(5) NOT NULL,
  date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_date (date)
);
```

---

## Implementation Example (Node.js + Express)

```javascript
const express = require('express');
const router = express.Router();

// Save result
router.post('/api/save-result', async (req, res) => {
  try {
    const { name, email, phone, score, profile, language } = req.body;
    
    // Validate input
    if (!name || !email || !phone || score === undefined) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields'
      });
    }
    
    // Save to database
    const result = await db.query(
      'INSERT INTO quiz_results (name, email, phone, score, profile, language) VALUES (?, ?, ?, ?, ?, ?)',
      [name, email, phone, score, profile, language]
    );
    
    res.json({
      success: true,
      message: 'Result saved successfully',
      id: result.insertId
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get all users (Admin only)
router.get('/api/users', authenticateAdmin, async (req, res) => {
  try {
    const users = await db.query(
      'SELECT * FROM quiz_results ORDER BY date DESC'
    );
    
    res.json({
      success: true,
      users: users,
      total: users.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get user results
router.get('/api/user-results', async (req, res) => {
  try {
    const { email } = req.query;
    
    if (!email) {
      return res.status(400).json({
        success: false,
        error: 'Email is required'
      });
    }
    
    const results = await db.query(
      'SELECT * FROM quiz_results WHERE email = ? ORDER BY date DESC',
      [email]
    );
    
    if (results.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'No results found'
      });
    }
    
    res.json({
      success: true,
      results: results,
      user: {
        name: results[0].name,
        email: results[0].email,
        phone: results[0].phone
      },
      total: results.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;
```

---

## Security Considerations

1. **Authentication**: Implement proper authentication for admin endpoints
2. **Input Validation**: Validate all input data before saving
3. **SQL Injection**: Use parameterized queries
4. **Rate Limiting**: Implement rate limiting to prevent abuse
5. **CORS**: Configure CORS properly for your domain
6. **HTTPS**: Use HTTPS in production

---

## Testing

### Test Save Result
```bash
curl -X POST http://localhost:3000/api/save-result \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "0791234567",
    "score": 4,
    "profile": "🔥 مهتم",
    "language": "ar"
  }'
```

### Test Get Users (Admin)
```bash
curl http://localhost:3000/api/users \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN"
```

### Test Get User Results
```bash
curl "http://localhost:3000/api/user-results?email=test@example.com"
```
