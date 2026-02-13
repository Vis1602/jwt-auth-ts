# JWT Auth – React Frontend

Simple React + TypeScript frontend for JWT authentication. Uses Vite, Axios, React Router, and Tailwind CSS.

## Folder Structure

```
frontend/
├── src/
│   ├── api/
│   │   ├── axiosInstance.ts   # Simple axios instance with base URL
│   │   └── authApi.ts         # Simple API functions (register, login, logout, getProfile)
│   ├── components/
│   │   ├── AuthCard.tsx       # Card layout for forms
│   │   └── ProtectedRoute.tsx # Redirects to login if not authenticated
│   ├── context/
│   │   └── AuthContext.tsx    # Auth state and functions (login, register, logout)
│   ├── pages/
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   └── Profile.tsx        # Protected page
│   ├── types/
│   │   └── auth.ts            # TypeScript types
│   ├── App.tsx                # Routes
│   ├── main.tsx
│   └── index.css              # Tailwind CSS
└── package.json
```

## How It Works (Simple!)

1. **API Functions** (`api/authApi.ts`)
   - Simple async functions that call the backend
   - `getProfile()` adds `Authorization: Bearer <token>` header manually
   - No complex interceptors - just plain API calls

2. **AuthContext** (`context/AuthContext.tsx`)
   - Stores `isAuthenticated`, `user`, and `isLoading` state
   - `login()` - calls API, saves tokens to localStorage, gets user profile
   - `register()` - calls API, then automatically logs in
   - `logout()` - calls API, clears tokens from localStorage
   - On app start, checks if token exists and validates it

3. **Protected Routes**
   - `ProtectedRoute` checks if user is authenticated
   - If not, redirects to `/login`

4. **Token Storage**
   - Tokens stored in `localStorage`
   - `accessToken` - used for API calls (15 min expiry)
   - `refreshToken` - used to get new access token (7 days expiry)

## Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at **http://localhost:5173**

## Backend Connection

- Backend must run at **http://localhost:5000**
- Make sure backend CORS allows `http://localhost:5173`

## API Endpoints Used

- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user (returns accessToken + refreshToken)
- `POST /auth/logout` - Logout user
- `GET /profile` - Get user profile (requires Bearer token)

## Simple Flow

1. User registers → tokens saved → redirected to profile
2. User logs in → tokens saved → redirected to profile
3. User visits protected route → checks token → if valid, show page
4. User logs out → tokens cleared → redirected to login

No fancy interceptors - just simple API calls! 🎉
