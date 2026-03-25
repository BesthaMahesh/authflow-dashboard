# Auth Dashboard Assignment

This is a simple full stack web application built with React.js for the frontend and Node.js with MongoDB for the backend. It includes a complete authentication flow that redirects users to a dashboard once they successfully log in.

## How to run the project locally

**1. Set up the Database**
Before running, you need to add your MongoDB connection string. Go into the `backend/.env` file and set the `MONGO_URI` variable to your own database URL.

**2. Start the Backend API**
Open a terminal, navigate into the `backend` folder, and run:
```bash
npm install
npm run dev
```
This will start the Node.js server on `http://localhost:5000`.

**3. Start the Frontend App**
Open a separate terminal, navigate into the `frontend` folder, and run:
```bash
npm install
npm run dev
```
This will spin up the React application using Vite (usually on `http://localhost:5173`).

---

### Features included
- Working login and registration system connected to MongoDB
- Basic form validation (checking valid emails and password length)
- A protected route so users can't see the dashboard without an active token
- A dashboard that displays the logged-in user's name alongside some dummy task management data
- Custom vanilla CSS styling (no Tailwind or UI libraries) to maintain full control over the design

*(Note: If you are running this for the first time, make sure to use the "Sign Up" button on the login screen first to create an account in your empty database before trying to log in!)*
