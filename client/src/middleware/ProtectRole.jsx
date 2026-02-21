import { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import storeContext from '../context/storeContext';

const ProtectRole = ({ role }) => {

  const { store } = useContext(storeContext);

  // 🔐 Not logged in
  if (!store?.userInfo) {
    return <Navigate to="/login" replace />;
  }

  // Normalize roles
  const userRole = String(store.userInfo.role || '').toLowerCase();

  const allowedRoles = Array.isArray(role)
    ? role.map(r => String(r).toLowerCase())
    : [String(role).toLowerCase()];

  // 🚫 Role not allowed
  if (!allowedRoles.includes(userRole)) {
    return <Navigate to="/dashboard/unable-access" replace />;
  }

  // ✅ Allowed
  return <Outlet />;
};

export default ProtectRole;
