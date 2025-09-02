import React, { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import PageLoader from '../components/Loader/PageLoader';

const PageNotFound = React.lazy(() => import('../pages/error/PageNotFound'));
const ResetPassword = lazy(() => import('../pages/resetPassword'));

const CommonRoutes = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* common pages  */}

        <Route path="/resetPassword" element={<ResetPassword />} />

        {/* 404 page  */}
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </Suspense>
  );
};

export default CommonRoutes;
