import React, { Suspense } from 'react';
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';

import AuthRoutes from './AuthRoutes';
import CommonRoutes from './CommonRoutes';
import PageLoader from '../components/Loader/PageLoader';
import CandidateRoutes from './private/CandidateRoutes';

const PageNotFound = React.lazy(() => import('../pages/error/PageNotFound'));

const RoutesConfig = () => {
  const basePath = import.meta.env.VITE_BASE_PATH || '/';
  return (
    <Router basename={basePath}>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* public routes */}
          <Route index element={<Navigate to="/auth/login" />} />
          <Route path="/*" element={<CommonRoutes />} />

          {/* auth routes  */}
          <Route path="/auth/*" element={<AuthRoutes />} />

          {/* protected routes  */}
          <Route path="/candidate/*" element={<CandidateRoutes />} />

          {/* 404 page  */}
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </Suspense>
    </Router>
  );
};

export default RoutesConfig;
