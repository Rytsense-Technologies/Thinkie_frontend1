import React, { useEffect, useState } from 'react';

const DisableDevTools = () => {
  const [devToolsOpen, setDevToolsOpen] = useState(false);
  useEffect(() => {
    const detectDevTools = () => {
      const threshold = 160; // Adjust based on browser behavior

      const widthThreshold = window.outerWidth - window.innerWidth > threshold;
      const heightThreshold = window.outerHeight - window.innerHeight > threshold;

      if (widthThreshold || heightThreshold) {
        setDevToolsOpen(true);
      } else {
        setDevToolsOpen(false);
      }
    };

    window.addEventListener('resize', detectDevTools);
    detectDevTools(); // Initial check on mount

    return () => {
      window.removeEventListener('resize', detectDevTools);
    };
  }, []);
  return (
    <>
      {devToolsOpen && (
        <div style={{ color: 'red', fontWeight: 'bold', textAlign: 'center', marginTop: '20px' }}>
          Alert: Developer Tools are open!
        </div>
      )}
    </>
  );
};

export default DisableDevTools;
