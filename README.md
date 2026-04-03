# Buyer Portal

A full-stack property browsing platform where users can explore listings and manage favourites.

---

## How to Run the App

### 1. Clone the repository

```
git clone <your-repo-url>
cd <project-folder>
```

### 2. Install dependencies

#### Frontend

```
cd frontend
npm install
```

#### Backend (if applicable)

```
cd ../backend
npm install
```

---

### 3. Set up environment variables

Create a `.env` file in the backend:

```
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret
```

---

### 4. Run the application

#### Start backend

```
nodemon server.js
```

#### Start frontend

```
cd ../frontend
npm run dev
```

---

### 5. Open in browser

```
http://localhost:5173
```

---

## 🔄 Example User Flow

### 1. Sign Up / Login

* User creates an account or logs in using email and password.

### 2. Browse Properties

* After login, user lands on the dashboard.
* All available properties are displayed.

### 3. Add to Favourites

* User clicks the favourite button on a property.
* Property is added to favourites.

### 4. View Favourites

* Switch to the **Favourites tab**.
* Only saved properties are displayed.

### 5. Remove Favourite

* Clicking the favourite button again removes it.

---

## Tech Stack

* Frontend: React + TypeScript + TailwindCSS
* Backend: Node.js + Express
* Database: MongoDB

---

## Notes

* Authentication is handled via JWT.
* Favourite properties are persisted per user.
