import React, { Suspense, lazy, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';

import AuthLayout from '../layouts/AuthLayout';
import PageLoader from '../components/Loader/PageLoader';
import { getAccessToken } from '../hooks/useLocalStorage';

const PageNotFound = React.lazy(() => import('../pages/error/PageNotFound'));

const Login = lazy(() => import('../pages/auth/login'));
const ForgotPassword = lazy(() => import('../pages/auth/forgotPassword'));

const AuthRoutes = () => {
  let location = useLocation();
  const navigate = useNavigate();

  const AccessToken = getAccessToken();

  useEffect(() => {
    if (AccessToken) {
      navigate('/candidate');
    }
  }, [location.pathname]);

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route index element={<Navigate to="/auth/login" />} />
        <Route path="/forgotPassword" element={<ForgotPassword />} />
        <Route path="/login" element={<Login />} />

        {/* 404 page  */}
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </Suspense>
  );
};

export default AuthRoutes;
