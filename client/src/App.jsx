import { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Login from './dashboard/pages/Login';
import WriterLogin from './dashboard/pages/WriterLogin';
import MainLayout from './dashboard/layout/MainLayout';
import Adminindex from './dashboard/pages/Adminindex';
import Writerindex from './dashboard/pages/Writerindex';

import ProtectDashboard from './middleware/ProtectDashboard';
import ProtectRole from './middleware/ProtectRole';

import Unable from './dashboard/pages/Unable';
import Profile from './dashboard/pages/Profile';
import News from './dashboard/pages/News';
import AddWriter from './dashboard/pages/AddWriter';
import Writers from './dashboard/pages/Writers';
import CreateNews from './dashboard/pages/CreateNews';
import EditWriter from './dashboard/pages/EditWriter';
import EditNews from './dashboard/pages/EditNews';

import storeContext from './context/storeContext';

function App() {
  const { store } = useContext(storeContext);

  const role = store?.userInfo?.role?.toLowerCase();

  return (
    <Routes>

      {/* ---------- ROOT REDIRECT ---------- */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* ---------- PUBLIC ---------- */}
      <Route path="/login" element={<Login />} />
      <Route path="/writer/login" element={<WriterLogin />} />

      {/* ---------- DASHBOARD (AUTH REQUIRED) ---------- */}
      <Route element={<ProtectDashboard />}>

        <Route path="/dashboard" element={<MainLayout />}>

          {/* ---------- DEFAULT ---------- */}
          <Route
            index
            element={
              role === 'admin'
                ? <Navigate to="/dashboard/admin" replace />
                : <Navigate to="/dashboard/writer" replace />
            }
          />

          {/* ---------- COMMON ---------- */}
          <Route path="unable-access" element={<Unable />} />
          <Route path="profile" element={<Profile />} />
          <Route path="news" element={<News />} />
          <Route path="news/create" element={<CreateNews />} />
          <Route path="news/edit/:news_id" element={<EditNews />} />

          {/* ---------- ADMIN ---------- */}
          <Route element={<ProtectRole role="admin" />}>
            <Route path="admin" element={<Adminindex />} />
            <Route path="writer/add" element={<AddWriter />} />
            <Route path="writers" element={<Writers />} />
            <Route path="writer/edit/:id" element={<EditWriter />} />
          </Route>

          {/* ---------- WRITER ---------- */}
          <Route element={<ProtectRole role="writer" />}>
            <Route path="writer" element={<Writerindex />} />
          </Route>

        </Route>
      </Route>

      {/* ---------- CATCH-ALL REDIRECT ---------- */}
      <Route path="*" element={<Navigate to="/login" replace />} />

    </Routes>
  );
}

export default App;
