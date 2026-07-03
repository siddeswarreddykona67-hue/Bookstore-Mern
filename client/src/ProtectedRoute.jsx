import { Navigate } from 'react-router-dom';
import { isLoggedIn } from './api';

export default function ProtectedRoute({ role, children }) {
  if (!isLoggedIn(role)) {
    return <Navigate to={`/${role}/login`} replace />;
  }
  return children;
}
