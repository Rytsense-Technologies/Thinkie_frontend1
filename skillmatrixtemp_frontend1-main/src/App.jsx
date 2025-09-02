import React, { useEffect } from 'react';
import MetaSettings from './settings/MetaSettings';
import LanguageSettings from './settings/LanguageSettings';
import ErrorSettings from './settings/ErrorSettings';

import ContextProvider from './contexts/Provider/ContextProvider';
import RoutesConfig from './routes';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import LayoutSettings from './settings/LayoutSettings';
import packageJson from '../package.json';

const queryClient = new QueryClient();
const App = () => {
  const currentVersion = packageJson.version;

  useEffect(() => {
    const storedVersion = localStorage.getItem('version');

    if (storedVersion !== currentVersion) {
      console.log('Version mismatch, clearing storage...');
      localStorage.clear(); // Clear all local storage
      localStorage.setItem('version', currentVersion); // Store the new version
      window.location.reload(true);
    }
  }, [currentVersion]);
  return (
    <QueryClientProvider client={queryClient}>
      {/* app details settings  */}
      <MetaSettings />

      {/* lang params to change app language  */}
      <LanguageSettings />

      <ContextProvider>
        {/* network & app error pages  */}
        <ErrorSettings>
          {/* page routes  */}
          <LayoutSettings>
            <RoutesConfig />
          </LayoutSettings>
        </ErrorSettings>
      </ContextProvider>
    </QueryClientProvider>
  );
};

export default App;
