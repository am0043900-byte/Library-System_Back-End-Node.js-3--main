# Library System API

A RESTful API for managing a library system with authors and books. Built with Node.js, Express, and MongoDB.

## Features

- **Author Management**: Create and delete authors
- **Book Management**: Create, retrieve, and delete books
- **Data Association**: Link books to authors with MongoDB references
- **Error Handling**: Comprehensive error handling for database operations
- **Data Validation**: Schema validation for authors and books

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v14 or higher)
- npm (comes with Node.js)
- MongoDB (local or cloud instance)

## Installation

1. **Clone the repository** (if applicable)
```bash
git clone <repository-url>
cd Task3-Library-System
```

2. **Install dependencies**
```bash
npm install
```

3. **Create environment file**
Create a `.env` file in the project root:
```env
MONGODB_URI=mongodb://localhost:27017/library-system
PORT=3000
```

Replace `MONGODB_URI` with your MongoDB connection string. For MongoDB Atlas:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/library-system
```

4. **Start the server**
```bash
npm start
```

The server will run on `http://localhost:3000`

## API Endpoints

### Authors

#### Create Author
```
POST /api/authors
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com"
}
```

**Response (201)**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "created_at": "2026-02-12T10:30:00.000Z"
  }
}
```

#### Delete Author
```
DELETE /api/authors/:id
```

**Response (200)**
```json
{
  "success": true,
  "message": "Author deleted successfully"
}
```

### Books

#### Create Book
```
POST /api/books
Content-Type: application/json

{
  "title": "The Great Gatsby",
  "author": "507f1f77bcf86cd799439011"
}
```

**Response (201)**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "The Great Gatsby",
    "author": "507f1f77bcf86cd799439011",
    "created_At": "2026-02-12T10:30:00.000Z"
  }
}
```

#### Get All Books
```
GET /api/books
```

**Response (200)**
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "title": "The Great Gatsby",
      "author": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "created_At": "2026-02-12T10:30:00.000Z"
    }
  ]
}
```

#### Delete Book
```
DELETE /api/books/:id
```

**Response (200)**
```json
{
  "success": true,
  "message": "Book deleted successfully"
}
```

## Project Structure

```
Task3-Library-System/
├── models/
│   ├── Author.js          # Author schema and model
│   └── Book.js            # Book schema and model
├── routes/
│   ├── authorRoutes.js    # Author endpoints
│   └── bookRoutes.js      # Book endpoints
├── server.js              # Express app setup and server configuration
├── package.json           # Project dependencies
├── .env                   # Environment variables (not in repo)
├── .gitignore             # Git ignore file
└── README.md              # This file
```

## Technologies Used

- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **Dotenv**: Environment variable management

## Error Handling

The API includes error handling for:
- Duplicate email entries (HTTP 400)
- Invalid ObjectId references (HTTP 400)
- Missing required fields (HTTP 400)
- Resource not found (HTTP 404)
- Server errors (HTTP 500)

## Development

To run the server in development mode (with auto-restart on changes):

```bash
npm install --save-dev nodemon
npm run dev
```

Update your `package.json` scripts:
```json
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}
```

## Testing with Postman

1. Import the API endpoints into Postman
2. Set base URL to `http://localhost:3000`
3. Create an author first using the POST /api/authors endpoint
4. Copy the author `_id` from the response
5. Create books by using that author ID in the author field

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please open an issue in the repository.
