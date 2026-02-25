# NYAAY AI Project Requirements & Dependencies

This document provides a comprehensive list of dependencies and prerequisites required to set up and run the NYAAY AI project. The project is structured with a React frontend and a Node.js backend.

## Prerequisites
- **Node.js**: v18.x or higher is recommended.
- **Package Manager**: npm (v9.x or higher) or Yarn.
- **Git**: For version control.
- **OpenAI API Key**: Required for backend services that integrate with OpenAI.

## Project Structure
The project is split into two main directories:
1. **Frontend**: Located in the root directory (`/`).
2. **Backend**: Located in the `/backend` directory.

---

## Frontend Dependencies

The frontend is built using React and bootstrapped with Create React App.

**Core Dependencies:**
- `react` (^19.2.4) - The core UI library.
- `react-dom` (^19.2.4) - For rendering React components in the DOM.
- `react-scripts` (5.0.1) - Scripts and configuration used by Create React App.
- `web-vitals` (^2.1.4) - For measuring performance metrics.

**Testing Dependencies:**
- `@testing-library/react` (^16.3.2) - Testing utility for React components.
- `@testing-library/dom` (^10.4.1) - Core testing library for DOM manipulation.
- `@testing-library/jest-dom` (^6.9.1) - Custom Jest matchers to test the state of the DOM.
- `@testing-library/user-event` (^13.5.0) - Simulates user interactions for tests.

---

## Backend Dependencies

The backend is built with Node.js and uses ES modules.

**Core Dependencies:**
- `axios` (^1.13.5) - For making HTTP requests to external APIs.
- `cors` (^2.8.6) - Cross-Origin Resource Sharing middleware for Express/Node.js.
- `dotenv` (^17.3.1) - For loading environment variables from a `.env` file into `process.env`.
- `openai` (^6.22.0) - Official OpenAI SDK for interacting with their AI models.

**Note:** The backend uses ES Modules (`"type": "module"` in `package.json`), meaning `import/export` syntax is used instead of `require()`.

---

## Environment Variables (.env)

You will need to create a `.env` file in your `/backend` directory to store your sensitive configurations:

```env
# Example .env file for the backend
PORT=5000
OPENAI_API_KEY=your_openai_api_key_here
```

---

## Setup & Installation Instructions

Follow these steps to set up the project locally:

### 1. Clone the repository
```bash
git clone <repository_url>
cd NYAYAI
```

### 2. Install Frontend Dependencies
From the root directory:
```bash
npm install
# or
yarn install
```

### 3. Install Backend Dependencies
Navigate to the backend directory and install:
```bash
cd backend
npm install
# or
yarn install
```

### 4. Running the Application

To run both services simultaneously, you need two terminal windows:

**Terminal 1 (Backend):**
```bash
cd backend
node server.js
```

**Terminal 2 (Frontend):**
```bash
# from the root directory
npm start
```
Your frontend should now be running on `http://localhost:3000` and the backend should be actively listening for API requests (likely on `http://localhost:5000` or the port defined in your backend server file).
