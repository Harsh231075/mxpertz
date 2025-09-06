# Authentication System Guide

## 🚀 How to Test the Authentication System

### **Backend Integration Ready**

The system is now configured to work with your backend API at `http://localhost:8000`. 

### **API Endpoints Expected:**

#### **Login Endpoint:**
- **URL:** `POST /api/auth/login`
- **Body:** `{ email, password }`
- **Response:** `{ token, user }`

#### **Register Endpoint:**
- **URL:** `POST /api/auth/register`
- **Body:** `{ name, email, password, role }`
- **Response:** `{ token, user }`

#### **Token Verification:**
- **URL:** `GET /api/auth/verify`
- **Headers:** `Authorization: Bearer {token}`
- **Response:** `{ user }`

### **Testing Steps:**

1. **Start Your Backend Server**
   - Make sure your backend is running on `http://localhost:8000`
   - Ensure the API endpoints are properly configured

2. **Visit the Landing Page** (`http://localhost:5174/`)
   - You'll see "Login" and "Register" buttons in the navbar

3. **Test Registration:**
   - Click "Register" button
   - Fill out the form with your details
   - Select role (Patient or Doctor)
   - After successful registration, you'll be redirected to the appropriate dashboard

4. **Test Login:**
   - Click "Login" button
   - Use the credentials you registered with
   - After successful login, you'll be redirected to the appropriate dashboard

5. **Test Role-Based Access:**
   - **Doctor Login:** Access to `/doctor/dashboard`, `/doctor/profile`, `/doctor/appointments`
   - **Patient Login:** Access to `/patient/dashboard`, `/patient/profile`, `/patient/appointments`, `/patient/book`

6. **Test Navigation:**
   - When logged in, the navbar shows your name, Dashboard, Profile, and Logout buttons
   - The sidebar shows role-appropriate navigation items
   - Clicking "Dashboard" or "Profile" takes you to the correct role-based page

7. **Test Logout:**
   - Click the logout button in the navbar
   - You'll be redirected back to the landing page
   - The navbar will show "Login" and "Register" buttons again

### **Key Features Implemented:**

✅ **Zustand State Management**
- Global authentication state using Zustand
- Persistent storage with localStorage
- Clean, efficient state management

✅ **Role-Based Authentication**
- Different dashboards for doctors and patients
- Role-based navigation and access control
- Automatic redirection based on user role

✅ **Dynamic Navbar**
- Shows login/register when not authenticated
- Shows user profile, dashboard, and logout when authenticated
- Displays user name and role

✅ **Persistent Authentication**
- User stays logged in after page refresh
- Token-based authentication with localStorage
- Automatic token verification on app start

✅ **Backend Integration Ready**
- Configured to work with your backend at `http://localhost:8000`
- Proper error handling and loading states
- Axios for API calls with proper error handling

### **Zustand Store Structure:**

The authentication store (`/src/store/auth.js`) includes:
- **State:** `user`, `isAuthenticated`, `isLoading`, `error`
- **Actions:** `login`, `register`, `logout`, `verifyToken`
- **Helpers:** `getDashboardPath`, `getProfilePath`
- **Persistence:** Automatic localStorage sync

### **Backend Integration:**

The system is already configured to work with your backend. Just ensure your backend provides the expected API endpoints:

```javascript
// Your backend should return this format:
{
  "token": "jwt_token_here",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "patient" // or "doctor"
  }
}
```

The Zustand store will handle all the state management automatically!
