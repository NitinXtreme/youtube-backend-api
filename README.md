# YouTube Backend API

A production-ready YouTube Backend built using Node.js, Express.js, MongoDB, JWT Authentication, Cloudinary, and Multer.

## Features

- User Authentication (JWT)
- Register User
- Login User
- Logout User
- Refresh Access Token
- Get Current User
- Change Password
- Update Account
- Update Avatar
- Upload Video
- Get All Videos
- Update Video

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Bcrypt
- Multer
- Cloudinary
- Cookie Parser

## Folder Structure

```
src
├── controllers
├── models
├── routes
├── middlewares
├── utils
├── db
├── config
└── index.js
```

## Installation

```bash
git clone <repo-url>

cd youtube-backend-api

npm install
```

## Environment Variables

Create a `.env` file.

```env
PORT=

MONGODB_URI=

ACCESS_TOKEN_SECRET=
ACCESS_TOKEN_EXPIRY=

REFRESH_TOKEN_SECRET=
REFRESH_TOKEN_EXPIRY=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

## Run

```bash
npm run dev
```

## API Endpoints

### User

- POST /api/v1/users/register
- POST /api/v1/users/login
- POST /api/v1/users/logout
- POST /api/v1/users/refresh-token
- GET /api/v1/users/current-user
- PATCH /api/v1/users/change-password
- PATCH /api/v1/users/update-account
- PATCH /api/v1/users/update-avatar

### Videos

- POST /api/v1/videos
- GET /api/v1/videos
- PATCH /api/v1/videos/:videoId

## Author

Nitin Keshari
