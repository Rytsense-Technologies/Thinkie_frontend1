import React, { createContext, useMemo, useState, useEffect } from 'react';
import { getAccessToken } from '../hooks/useLocalStorage';
import { AppUrl } from '../constants/apiUrlConstants';
import { getData } from '../services/api/apiService';
import { useQuery } from '@tanstack/react-query';
import PageLoader from '../components/Loader/PageLoader';
import { useAlert } from '../hooks/useContextStore';
import { useNavigate } from 'react-router-dom';
import { logoutCandidate } from '../components/logout/logout';
import { useTranslation } from 'react-i18next';

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const [appData, setAppData] = useState({});
  const { showAlert } = useAlert();
  const navigate = useNavigate();
  const accessToken = getAccessToken();
  const { t, i18n } = useTranslation();

  const getInsights = async () => {
    if (!accessToken) {
      logoutCandidate({ navigation: () => navigate('/auth') });
      return {};
    }

    try {
      const [res1, res2] = await Promise.all([getData(AppUrl.candidateInsight), getData(AppUrl.sectionInsight)]);

      if (res1?.status == '1' || res2?.status == '1') {
        return { ...res1.data, ...res2.data };
      } else {
        return {};
      }
    } catch (error) {
      showAlert({
        message: t('apiMessages.unknownError'),
        status: 'error',
      });
      logoutCandidate({ navigation: () => navigate('/auth') });
    }
  };

  const { data, isLoading } = useQuery({
    queryKey: ['Insight', i18n.language,accessToken],
    queryFn: getInsights,
    refetchInterval: 60000,
  });

  useEffect(() => {
    if (data) {
      setAppData(data);
    }
  }, [data]);

  const value = useMemo(() => ({ userData: appData }), [appData]);

  return <AppContext.Provider value={value}>{isLoading ? <PageLoader /> : children}</AppContext.Provider>;
};

export default AppContextProvider;
