import { Outlet, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import storeContext from '../context/storeContext';

const ProtectDashboard = () => {
  const { store } = useContext(storeContext);

  // 🔍 DEBUG (temporary)
  console.log('ProtectDashboard store:', store);
  console.log('userInfo:', store?.userInfo);

  if (!store?.userInfo) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectDashboard;
