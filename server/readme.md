# 🏠 BookMyStay

BookMyStay is a MERN Stack based accommodation booking platform backend.  
It provides APIs for user authentication, property listings, profile management, and booking management.

The project is built using Node.js, Express.js, MongoDB, and JWT authentication.

---

# 🚀 Features

## 🔐 Authentication System
- User registration
- User login
- Secure password handling
- JWT based authentication
- Protected API routes

## 👤 User/Profile Management
- Create user account
- Manage user profile
- Fetch profile details

## 🏡 Listing Management
- Create property listings
- Get all available listings
- Get single listing details
- Update listings
- Delete listings
- Host based authorization

## 📅 Booking Management
- Create property bookings
- View booking details
- User based booking access
- Listing booking management

---

# 🛠️ Tech Stack

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)

## Development Tools
- VS Code
- Postman
- MongoDB Compass
- Nodemon

---

# 📂 Folder Structure

```
BookMyStay

├── client/

├── server/

│
├── middleware/
│   └── auth.js
│
├── models/
│   ├── booking.js
│   ├── listing.js
│   ├── profile.js
│   └── user.js
│
├── routes/
│   ├── auth.js
│   ├── booking.js
│   ├── listing.js
│   └── profile.js
│
├── .env
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

---

# ⚙️ Installation

Clone the repository:

```bash
git clone <repository-url>
```

Go inside server folder:

```bash
cd BookMyStay/server
```

Install dependencies:

```bash
npm install
```

---

# 🔑 Environment Setup

Create `.env` file inside server folder.

Add:

```env
PORT=9000

MONGO_URI=your_mongodb_connection_url

JWT_SECRET=your_secret_key
```

---

# ▶️ Start Server

Run:

```bash
npm start
```

or

```bash
node server.js
```

Server will start at:

```
http://localhost:9000
```

---

# 📡 API Routes

## Authentication APIs

Base Route:

```
/api/auth
```

---

## Register User

Request:

```
POST /api/auth/register
```

Body:

```json
{
    "name":"John Doe",
    "email":"john@gmail.com",
    "password":"123456"
}
```

---

## Login User

Request:

```
POST /api/auth/login
```

Body:

```json
{
    "email":"john@gmail.com",
    "password":"123456"
}
```

Response:

```json
{
    "token":"JWT_TOKEN"
}
```

---

# 🏡 Listing APIs

Base Route:

```
/api/listings
```

---

## Create Listing

Protected Route 🔒

Request:

```
POST /api/listings
```

Body:

```json
{
"title":"Luxury Villa",
"description":"Beautiful house",
"location":"Mumbai",
"price":5000
}
```

---

## Get All Listings


```
GET /api/listings
```

---

## Get Listing By ID


```
GET /api/listings/:id
```

---

## Delete Listing


Protected Route 🔒


```
DELETE /api/listings/:id
```

Only listing owner can delete the listing.

---

# 📅 Booking APIs


Base Route:

```
/api/bookings
```

---

## Create Booking

Protected Route 🔒


```
POST /api/bookings
```

Example:


```json
{
"listingId":"listing_id",
"checkIn":"2026-06-01",
"checkOut":"2026-06-05"
}
```

---

## Get Booking Details


Protected Route 🔒


```
GET /api/bookings/:id
```

---

# 👤 Profile APIs


Base Route:

```
/api/profile
```

---

## Get Profile


Protected Route 🔒


```
GET /api/profile
```

---

## Update Profile


Protected Route 🔒


```
PUT /api/profile
```

---

# 🔒 Authorization


Protected routes require JWT token.


Pass token inside headers:


```
Authorization: Bearer YOUR_TOKEN
```

---

# 🗄️ Database Models


## User Model


```javascript
{
 name:String,
 email:String,
 password:String
}
```


## Listing Model


```javascript
{
 title:String,
 description:String,
 hostId:ObjectId
}
```


## Booking Model


```javascript
{
 listingId:ObjectId,
 userId:ObjectId,
 checkIn:Date,
 checkOut:Date
}
```


---

# 🌟 Future Enhancements


- Image upload system
- Payment gateway integration
- Review and rating system
- Search and filter functionality
- Admin dashboard
- Email notification system


---

# 👨‍💻 Author


Developed by **Videsh**

⭐ BookMyStay - MERN Stack Accommodation Booking Platform

<!-- listing ke put(update)  route ke liye we have to use the ,token given at the time of  registerationon the platform -->
<!-- and token given at the time of login will be used at the time of post request, and here id is not required -->

