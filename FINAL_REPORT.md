# InspoSphere – Final Project Report

Date: October 21, 2025

Authors: Team InspoSphere

Repository root: `InspoSphere/`


## CHAPTER 1: INTRODUCTION

### 1.1 Background of the Study
Creative discovery platforms empower users to save, organize, and collaborate around visual content (pins) in boards. InspoSphere is a Pinterest-like web application designed to simplify inspiration curation and collaborative ideation. The system offers account creation and authentication, creation and management of boards, pin uploads with metadata, social interactions (likes, comments), and credibility scoring to promote reliable sources. The solution emphasizes a minimal, understandable stack (HTML/CSS/JS + Node.js/Express + MongoDB) to stay approachable for student teams while still demonstrating complete end-to-end functionality.

### 1.2 Objectives
- Build a functional, full-stack Pinterest-style application.
- Support secure user authentication using JWT.
- Enable board lifecycle operations: create, read, update, delete (CRUD) with collaborators.
- Allow pin management with tags and source links; compute a credibility score for each pin.
- Provide social features: like and comment on boards with proper authorization.
- Deliver an approachable UI with responsive design and clean interactions.

### 1.3 Scope and Limitations
Scope:
- Web app with separate client (static HTML/CSS/JS) and server (Express/MongoDB) directories.
- Authenticated endpoints for boards and pins.
- File uploads for images via `multer` (server) and accessible `uploads/` directory.
- Frontend pages for login, signup, boards list, board detail, profile, etc.

Limitations:
- No real-time WebSocket updates; UI uses fetch and optimistic updates.
- AI tagging is represented in schema but not fully integrated with an external ML model.
- Some client flows provide “test/fallback” behavior when backend is unavailable (useful for demos).
- Admin/moderation and access control beyond owner/collaborator roles are out of scope.


## CHAPTER 2: PROBLEM IDENTIFICATION

### 2.1 Problem Statement
Creative teams need a lightweight platform to collect visual inspirations, group them into topic-based boards, and collaborate via comments and likes—without steep learning curves or heavy infrastructure. Existing solutions can be complex or proprietary; a pedagogically sound open implementation helps learning and customization.

#### 2.1.1 Background
Learners frequently build CRUD apps but often miss collaborative features, media handling, security, and UX polish. InspoSphere frames these concerns within an approachable, real-world product.

#### 2.1.2 Problem Description
Users require:
- Secure accounts to persist their work.
- Straightforward board creation with collaborators.
- Pin uploads with trustworthy source indicators.
- Social interactions to gather feedback (likes/comments) with correct permissions.
- Responsive, friendly UI that works locally and with minimal setup.


## CHAPTER 3: SOFTWARE ENGINEERING APPROACH

### 3.1 Software Model used
We followed an iterative-incremental approach:
- Iteration 1: Core scaffolding (Express server, static client, MongoDB models).
- Iteration 2: Authentication and protected APIs.
- Iteration 3: Boards and pins CRUD.
- Iteration 4: Social interactions (likes, comments) and authorization rules.
- Iteration 5: UI refinements, credibility scoring utility, and test scripts.

This approach enabled continuous testing and feedback after each slice.

### 3.2 Platform Specification

#### 3.2.1 Hardware Specification
- Development machine: Any x64 system with 4+ GB RAM.
- Verified on Linux; runs locally using Node.js and MongoDB Community.

#### 3.2.2 Software Specifications
- Runtime: Node.js ≥ 14 (tested against modern Node versions)
- Backend: Express.js, Mongoose (MongoDB)
- Auth: JWT via `jsonwebtoken`, password hashing via `bcryptjs`
- Uploads: `multer`
- Frontend: HTML5, CSS3, Vanilla JS
- Optional: Firebase SDK scripts present for future integration


## CHAPTER 4: DESIGNS

References to code:
- Models: `server/models/*.js`
- Controllers: `server/controllers/*.js`
- Routes: `server/routes/*.js`
- Middleware: `server/middleware/auth.middleware.js`
- Frontend: `client/*.html`, `client/js/*.js`, `client/css/main.css`

### 4.1 Use Case Diagram
```mermaid
graph TD
  U[User] -->|Register/Login| AUTH[Auth Service]
  U -->|Create/Manage| B[Boards]
  U -->|Upload/View| P[Pins]
  U -->|Like/Comment| S[Social Interactions]
  U -->|View Credibility| C[Credibility Scoring]

  AUTH -->|JWT| API[(Express API)]
  B --> API
  P --> API
  S --> API
  C --> API

  API -->|Persist| DB[(MongoDB)]
```

### 4.2 Sequence Diagram
Login and access boards:
```mermaid
sequenceDiagram
  participant User
  participant Client as Client (JS)
  participant API as Express API
  participant DB as MongoDB

  User->>Client: Submit email/password
  Client->>API: POST /api/auth/login
  API->>DB: Find user, verify password
  DB-->>API: User doc
  API-->>Client: 200 { token }
  Client->>API: GET /api/boards (Authorization: Bearer token)
  API->>DB: Query boards for user
  DB-->>API: Boards[]
  API-->>Client: 200 { boards }
```

### 4.3 Activity Diagram
Add comment to board:
```mermaid
flowchart TD
  A[Start] --> B[User enters comment]
  B --> C{Authenticated?}
  C -- No --> X[Show login]
  C -- Yes --> D[POST /api/boards/:id/comments]
  D --> E{Board exists?}
  E -- No --> Y[404 error]
  E -- Yes --> F[Validate text]
  F -- Invalid --> Z[400 error]
  F -- Valid --> G[Append comment, save]
  G --> H[Populate author]
  H --> I[201 response with comment]
  I --> J[UI updates list]
  J --> K[End]
```


## CHAPTER 5: IMPLEMENTATION PHASE

### 5.1 Technology Used & its Characteristics
- Express.js: Minimalist web framework for routing and middleware. Used in `server/app.js`, `routes/*`, `controllers/*`.
- MongoDB + Mongoose: Flexible schema modeling, relations via ObjectId refs. See `models/*.js`.
- JWT (`jsonwebtoken`): Stateless auth with middleware `protect` in `middleware/auth.middleware.js`.
- Bcrypt (`bcryptjs`): Password hashing for secure storage (`auth.controller.js`).
- Multer: Handles multipart/form-data for image uploads (see `routes/upload.routes.js` and `server/uploads/`).
- Vanilla JS Fetch: Client-side API calls with token header, e.g., `client/js/main.js`.
- CSS responsive UI: `client/css/main.css` and enhanced board detail styles.

Key backend flows:
- Auth: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/profile` (via `getProfile`).
- Boards: `POST /api/boards`, `GET /api/boards`, `GET /api/boards/:id`, `PUT /api/boards/:id`, `DELETE /api/boards/:id`, `POST /api/boards/:id/collaborators`.
- Social: `POST /api/boards/:id/like`, `DELETE /api/boards/:id/like`, `POST /api/boards/:id/comments`, `DELETE /api/boards/:id/comments/:commentId`.
- Pins: Endpoints under `/api/pins` (see `server/routes/pins.routes.js`).

Data models (high-level):
- User: name, email, passwordHash, avatarUrl, username, bio, followers, following.
- Board: title, description, coverImage, owner, collaborators, likes, comments[{author, text, createdAt}].
- Pin: board, title, imageUrl, sourceUrl, tags, aiTags[{label, score}], credibility.

Authorization highlights:
- All board routes protected by `router.use(protect)`.
- Only owners can update/delete boards; only authors or board owners can delete comments.
- Like/unlike operations prevent duplicates and report counts.

Credibility scoring:
- `server/utils/credibility.js` computes score from `sourceUrl` using protocol and trusted domains.

### 5.2 GUI (Snapshots) with description of each GUI
(Insert screenshots captured from running app. Suggested filenames: `docs/img/index.png`, `docs/img/login.png`, `docs/img/boards.png`, `docs/img/board-detail.png`, `docs/img/profile.png`.)

- Landing (`client/index.html`): Marketing hero, call-to-action buttons, navigation to signup/boards.
- Login (`client/login.html`): Email/password form, fallback to demo login in `main.js` if backend unavailable.
- Boards (`client/boards.html`):
  - Left profile sidebar with editable profile form and quick actions (Create Board, Upload Pin).
  - Main content shows search, view controls, and a masonry/grid of boards.
  - Uses `client/js/inspoSphere-boards.js` for rich interactions and `client/js/main.js` for auth and API calls.
- Board Detail (`client/board-detail.html`):
  - Enhanced styling with action buttons: Like/Unlike, Share, Delete.
  - Comments panel with add/delete; live count of likes; pins grid with credibility badges and tags.
- Profile (`client/profile.html` / in-pane profile):
  - Editable name, username, bio; dynamic avatar; local persistence for demo; hooks ready for API.

Accessibility and responsiveness:
- High contrast buttons, large hit targets, semantic HTML where feasible, responsive grids.


## CHAPTER 6: RESULTS AND DISCUSSION

### 6.1 Results
- Implemented end-to-end user registration/login with hashed passwords and JWT.
- Boards CRUD and collaborator management operational with authorization checks.
- Social features (like, comment, delete comment, delete board) tested using `test-like-comment.js` and `simple-comment-test.js`.
- Credibility scoring utility integrated in pin model logic and exposed in UI via badges.
- Frontend provides responsive layouts and an enjoyable UX; board detail page features advanced styling.

### 6.2 Discussion
- Iterative delivery ensured minimal regressions and steady growth of features. The separation of concerns (models, controllers, routes, middleware) kept code maintainable.
- Demo-friendly fallbacks in the client allow progress without full backend availability, aiding classroom use. The trade-off is ensuring environments toggle to “real API” for production.
- Security posture includes hashed passwords, JWT-based protection, and basic authorization; future work can include rate limiting, audit logs, and more granular roles.


## CHAPTER 7: CONCLUSIONS & FUTURE WORK

Conclusions:
- InspoSphere demonstrates a complete, modern, educational example of a collaborative inspiration platform. It covers user auth, content management, social interactions, and a UI that feels familiar.

Future Work:
- Real-time updates via WebSockets for comments/likes and collaboration presence.
- Full AI tagging pipeline and search-by-embedding.
- Richer access control: board privacy levels, organization/team spaces, and role hierarchies.
- Media optimization and CDN integration for performance.
- Progressive Web App (PWA) features for offline mode.


## REFERENCES
- Express.js – https://expressjs.com/
- MongoDB & Mongoose – https://mongoosejs.com/
- JSON Web Tokens – https://jwt.io/
- Multer – https://github.com/expressjs/multer
- Node.js – https://nodejs.org/
- Mermaid diagrams – https://mermaid.js.org/
- UI inspiration – Pinterest product patterns
