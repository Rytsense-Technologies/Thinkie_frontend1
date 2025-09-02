import React, { Suspense, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import ProtectedLayout from '../../layouts/ProtectedLayout';
import { getAccessToken } from '../../hooks/useLocalStorage';

import PageLoader from '../../components/Loader/PageLoader';

const PageNotFound = React.lazy(() => import('../../pages/error/PageNotFound'));

const CandidateDashboard = React.lazy(() => import('../../pages/candidate/dashboard'));
const CandidateAssessment = React.lazy(() => import('../../pages/candidate/assessment'));
const CandidateProfile = React.lazy(() => import('../../pages/candidate/profile'));
const CandidateResults = React.lazy(() => import('../../pages/candidate/results'));

const CandidateRoutes = () => {
  let location = useLocation();
  const navigate = useNavigate();
  const AccessToken = getAccessToken();

  useEffect(() => {
    if (AccessToken) {
    } else {
      navigate('/auth/login');
    }
  }, [location.pathname]);
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<ProtectedLayout />}>
          <Route index element={<Navigate to="dashboard" />} />
          <Route path="/dashboard" element={<CandidateDashboard />} />
          <Route path="/profile" element={<CandidateProfile />} />
          <Route path="/results" element={<CandidateResults />} />
          <Route path="/assessment" element={<CandidateAssessment />} />
        </Route>

        {/* 404 page  */}
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </Suspense>
  );
};

export default CandidateRoutes;
