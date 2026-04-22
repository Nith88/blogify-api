# Blogify API - Setup and Configuration Guide

## ✅ Implementation Complete

Your Blogify API is now fully configured with MongoDB Atlas integration, complete Mongoose models, a clean service layer, thin controllers, and full CRUD functionality.

---

## 🔧 Configuration Steps

### 1. **Set Up MongoDB Atlas**

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account or log in
3. Create a new cluster
4. Create a database user with a strong password
5. Get your connection string from the "Connect" button
6. Copy the connection string (format: `mongodb+srv://username:password@cluster-name.mongodb.net/database-name?retryWrites=true&w=majority`)

### 2. **Configure Environment Variables**

Copy the `.env.example` file to `.env`:

```bash
cp .env.example .env
```

Edit the `.env` file and replace the placeholder values:

```env
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER_NAME.mongodb.net/YOUR_DATABASE?retryWrites=true&w=majority
PORT=3000
```

**Important**: Never commit your `.env` file to version control. It's already in `.gitignore`.

---

## 📚 API Structure

### Models
- **User Model** (`src/models/user.model.js`) - User schema with name, email, password
- **Post Model** (`src/models/post.model.js`) - Post schema with title, content, and author reference

### Service Layer
- **Posts Service** (`src/services/posts.service.js`) - All database operations abstracted here
  - `getAllPosts()` - Fetch all posts with author info
  - `getPostById(postId)` - Fetch single post by ID
  - `createPost(postData)` - Create a new post
  - `updatePost(postId, updateData)` - Update an existing post
  - `deletePost(postId)` - Delete a post

### Controllers
- **Posts Controller** (`src/controllers/posts.controller.js`) - Thin layer that delegates to service
  - Handles HTTP requests/responses
  - All database logic delegated to service layer

### Routes
- **Posts Routes** (`src/routes/posts.routes.js`) - All 5 CRUD endpoints

---

## 🚀 Running the Application

### Start the development server:

```bash
npm run dev
```

### Start the production server:

```bash
npm start
```

The server will run at `http://localhost:3000`

---

## 📝 API Endpoints

All endpoints are prefixed with `/api/v1/posts`

### 1. **GET All Posts**
```http
GET /api/v1/posts
```

**Response:**
```json
{
  "success": true,
  "data": {
    "posts": [
      {
        "_id": "...",
        "title": "Post Title",
        "content": "Post content...",
        "author": {
          "_id": "...",
          "name": "Author Name",
          "email": "author@email.com"
        },
        "createdAt": "2024-01-01T00:00:00Z",
        "updatedAt": "2024-01-01T00:00:00Z"
      }
    ]
  },
  "error": null
}
```

### 2. **GET Single Post by ID**
```http
GET /api/v1/posts/:postId
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "title": "Post Title",
    "content": "Post content...",
    "author": {
      "_id": "...",
      "name": "Author Name",
      "email": "author@email.com"
    },
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z"
  }
}
```

### 3. **POST Create New Post**
```http
POST /api/v1/posts
Content-Type: application/json

{
  "title": "New Post",
  "content": "Post content here...",
  "author": "USER_OBJECT_ID"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "title": "New Post",
    "content": "Post content here...",
    "author": {
      "_id": "...",
      "name": "Author Name",
      "email": "author@email.com"
    },
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z"
  }
}
```

### 4. **PATCH Update Post**
```http
PATCH /api/v1/posts/:postId
Content-Type: application/json

{
  "title": "Updated Title",
  "content": "Updated content..."
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "title": "Updated Title",
    "content": "Updated content...",
    "author": {
      "_id": "...",
      "name": "Author Name",
      "email": "author@email.com"
    },
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-02T00:00:00Z"
  }
}
```

### 5. **DELETE Post**
```http
DELETE /api/v1/posts/:postId
```

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "Post deleted successfully."
  }
}
```

---

## 🗂️ Project Structure

```
src/
├── index.js                          # Main server entry point
├── config/
│   └── db.js                         # MongoDB connection logic
├── models/
│   ├── user.model.js                 # User schema
│   └── post.model.js                 # Post schema with author reference
├── services/
│   └── posts.service.js              # All database operations (abstracted)
├── controllers/
│   ├── posts.controller.js           # Thin controller layer
│   └── user.controllers.js           # User controller (for future use)
├── routes/
│   ├── index.js                      # Main router
│   ├── posts.routes.js               # All 5 post endpoints
│   └── user.routes.js                # User routes (for future use)
├── middleware/
│   └── errorHandler.js               # Global error handling
└── utils/                            # Utility functions (for future use)
```

---

## 🔑 Key Features

✅ **MongoDB Atlas Integration** - Fully connected with environment variables
✅ **Complete Mongoose Models** - User and Post with proper references
✅ **Service Layer Abstraction** - All database queries isolated in `posts.service.js`
✅ **Thin Controllers** - Clean delegation to service layer
✅ **Full CRUD Operations** - All 5 endpoints functional
✅ **Data Population** - GET endpoints include author information via `.populate()`
✅ **Error Handling** - Global error handler middleware
✅ **Environment Variables** - Secure configuration with `.env`

---

## 🧪 Testing with Postman or cURL

### Create a user first (optional for demo):
```bash
# You'll need to implement user creation endpoints for this to work
# For now, create a user through MongoDB Atlas directly or add user endpoints
```

### Create a post:
```bash
curl -X POST http://localhost:3000/api/v1/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My First Blog Post",
    "content": "This is the content of my first post",
    "author": "USER_OBJECT_ID_HERE"
  }'
```

### Get all posts:
```bash
curl http://localhost:3000/api/v1/posts
```

### Get a specific post:
```bash
curl http://localhost:3000/api/v1/posts/POST_ID_HERE
```

### Update a post:
```bash
curl -X PATCH http://localhost:3000/api/v1/posts/POST_ID_HERE \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Title"
  }'
```

### Delete a post:
```bash
curl -X DELETE http://localhost:3000/api/v1/posts/POST_ID_HERE
```

---

## 📋 What's Next?

1. **User Endpoints** - Implement user registration and login with authentication
2. **Validation** - Add request validation using `express-validator`
3. **Authentication** - Add JWT tokens for secure requests
4. **Comments** - Add a comment system with nested references
5. **Pagination** - Add pagination to the GET all posts endpoint
6. **Filtering** - Add filters for search and filtering

---

## 🐛 Troubleshooting

### MongoDB Connection Error
- Check your `.env` file has the correct `MONGO_URI`
- Ensure MongoDB Atlas cluster is active
- Verify username and password in connection string
- Check that your IP is whitelisted in MongoDB Atlas security settings

### Port Already in Use
- Change `PORT` in `.env` to a different value
- Or kill the process using the port

### Mongoose Validation Error
- Check that required fields are provided in POST/PATCH requests
- Ensure `author` field contains a valid User ObjectId

---

## 📞 Support

For more information, refer to:
- [Mongoose Documentation](https://mongoosejs.com/)
- [MongoDB Atlas Documentation](https://docs.mongodb.com/atlas/)
- [Express.js Documentation](https://expressjs.com/)
