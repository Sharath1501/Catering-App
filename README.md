# Catering App

A robust backend application for a catering service, built with Node.js, Express, and MongoDB.

## Features

- **RESTful API**: Built with Express.js.
- **Database**: MongoDB integration using Mongoose.
- **Real-time Communication**: Socket.io for real-time updates.
- **Authentication**: Secure JWT-based authentication.
- **Security**: Implements Helmet for security headers and CORS.
- **Rate Limiting**: Protects against brute-force attacks.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JSON Web Tokens (JWT), bcryptjs
- **Real-time**: Socket.io

## Installation

1.  Clone the repository:
    ```bash
    git clone git@github.com:Sharath1501/Catering-App.git
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Set up environment variables:
    Create a `.env` file in the root directory and add your configuration (e.g., PORT, MONGODB_URI, JWT_SECRET).

## Usage

Start the server:
```bash
npm start
```
(Note: You may need to add a start script to package.json if it's missing)

## License

ISC
