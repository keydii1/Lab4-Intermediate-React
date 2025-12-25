# Section 5: React Router v6 - Answers

## 5.3 Conceptual Questions

### Q1: Simple pattern for ProtectedRoute using Outlet and Navigate

```jsx
import { Navigate, Outlet } from 'react-router-dom';

function ProtectedRoute({ isAuthenticated }) {
  if (!isAuthenticated) {
    // Redirect to login, replace prevents going back
    return <Navigate to="/login" replace />;
  }

  // Render child routes
  return <Outlet />;
}

// Usage in router config:
{
  path: '/dashboard',
  element: <ProtectedRoute isAuthenticated={isAuth} />,
  children: [
    { path: '', element: <Dashboard /> },
    { path: 'settings', element: <Settings /> },
  ]
}
```

### Q2: Race condition problem with data loaders

When using React Router's data loaders (like in Remix or React Router 6.4+), loaders run **before** components render. This creates a race condition:

**The Problem:**

1. User navigates to `/dashboard`
2. Router starts loading data for Dashboard (loader runs)
3. ProtectedRoute component hasn't rendered yet, so it can't check authentication
4. Loader fetches protected data without auth check
5. THEN ProtectedRoute renders and might redirect

**The Issue:**

- Data loaders don't wait for component-level auth checks
- Protected data might be fetched before redirect happens
- This exposes data briefly or causes unnecessary API calls

**Solution:**
Move authentication checks into the loaders themselves, or use route-level guards/middleware instead of component-level checks.
