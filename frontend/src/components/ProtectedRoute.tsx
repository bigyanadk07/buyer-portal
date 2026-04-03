import { Navigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import Loader from './Loader';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { token, loading } = useAuth();

  // Wait for session restoration before deciding whether to redirect
  if (loading) return <Loader fullscreen />;

  return token ? <>{children}</> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;