import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function PrivateRoute(){
  const { user } = useAuth();
  if(!user) return <Navigate to="/login" replace />;
  return <Outlet />;
}
export function RoleGuard({ allowed }){
  const { user } = useAuth();
  if(!user) return <Navigate to="/login" replace />;
  if(!allowed.includes(user.role)) return <Navigate to="/" replace />;
  return <Outlet />;
}
