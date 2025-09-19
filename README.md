# InspoSphere

InspoSphere is an inspiration board platform where users register, upload pins, organize boards, and engage through likes and comments, backed by a Node.js/Express API with MongoDB and a vanilla JS/HTML front end.

A Pinterest-like collaborative board application built with a simple, modern tech stack.

## 🚀 Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js with Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)

## 📁 Project Structure

```
InspoSphere/
├── client/                 # Frontend HTML/CSS/JS
│   ├── index.html         # Landing page
│   ├── login.html         # User login
│   ├── signup.html        # User registration
│   ├── boards.html        # Board overview
│   ├── board-detail.html  # Individual board view
│   ├── css/
│   │   └── main.css       # Styling
│   └── js/
│       └── main.js        # Frontend logic
├── server/                # Backend API
│   ├── app.js            # Main server file
│   ├── config/           # Database configuration
│   ├── controllers/      # Route handlers
│   ├── middleware/       # Authentication middleware
│   ├── models/          # Database schemas
│   ├── routes/          # API endpoints
│   └── utils/           # Utility functions
└── package.json         # Project dependencies
```

## 🔧 Setup & Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd InspoSphere
   ```

2. **Install dependencies:**
   ```bash
   npm install
   cd server
   npm install
   ```

3. **Configure environment variables:**
   ```bash
   cd server
   cp .env.example .env
   ```
   
   Edit `.env` with your MongoDB connection string and JWT secret:
   ```env
   NODE_ENV=development
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/insposphere
   JWT_SECRET=your_secure_jwt_secret_here
   ```

4. **Start the server:**
   ```bash
   # From project root
   npm start
   
   # Or from server directory
   cd server
   npm start
   ```

5. **Open your browser:**
   Navigate to `http://localhost:3000`

## 🌟 Features

- **User Authentication**: Secure registration and login with JWT
- **Collaborative Boards**: Create and share inspiration boards
- **Pin Management**: Add images with titles, descriptions, and tags
- **Credibility Scoring**: Automatic source credibility assessment
- **Responsive Design**: Works on desktop and mobile devices
- **Real-time Updates**: Dynamic content loading with vanilla JS

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Boards (Protected)
- `GET /api/boards` - Get user's boards
- `POST /api/boards` - Create new board
- `GET /api/boards/:id` - Get specific board
- `PUT /api/boards/:id` - Update board
- `DELETE /api/boards/:id` - Delete board
- `POST /api/boards/:id/collaborators` - Add collaborator

### Pins (Protected)
- `POST /api/pins/boards/:boardId/pins` - Create pin
- `GET /api/pins/boards/:boardId/pins` - Get board pins
- `GET /api/pins/:id` - Get specific pin
- `PUT /api/pins/:id` - Update pin
- `DELETE /api/pins/:id` - Delete pin

## 🎯 Key Design Decisions

- **No Build Tools**: Pure HTML/CSS/JS for simplicity and faster development
- **Single Server**: Express.js handles both API and static file serving
- **JWT Authentication**: Stateless authentication for scalability
- **Vanilla JavaScript**: No frontend frameworks for lightweight performance
- **MongoDB**: Document-based storage perfect for flexible board/pin data

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Protected API routes
- Input validation and sanitization
- CORS configuration

## 📱 Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile responsive design
- ES6+ JavaScript features

## 🚀 Running in Production

1. Set `NODE_ENV=production` in your environment
2. Use a process manager like PM2
3. Configure reverse proxy (nginx)
4. Use MongoDB Atlas for database hosting
5. Implement proper logging and monitoring

## 📄 License

This project is licensed under the ISC License.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

---

Built with ❤️ using simple, effective web technologies.
