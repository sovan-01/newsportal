import { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import storeContext from '../context/storeContext';

const RedirectIfLoggedIn = ({ allowedRole }) => {
  const { store } = useContext(storeContext);

  // If user is logged in
  if (store?.userInfo) {
    // If this login page is for a specific role and user has different role, redirect to dashboard
    if (allowedRole && store.userInfo.role !== allowedRole) {
      return <Navigate to="/dashboard" replace />;
    }
    // If user is already logged in with correct role, redirect to dashboard
    return <Navigate to="/dashboard" replace />;
  }

  // If not logged in, show the login page
  return <Outlet />;
};

export default RedirectIfLoggedIn;