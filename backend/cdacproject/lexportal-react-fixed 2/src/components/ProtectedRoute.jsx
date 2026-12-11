import { Navigate } from 'react-router-dom';

function hasDemoSession() {
  return Boolean(
    localStorage.getItem('lexportal_demo_user') ||
    sessionStorage.getItem('lexportal_demo_user')
  );
}

export default function ProtectedRoute({ children }) {
  return hasDemoSession() ? children : <Navigate to="/sign-in" replace />;
}
