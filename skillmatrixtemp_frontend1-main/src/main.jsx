import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './theme/css/index.css';
import './lang/i18n.js';
import { BrowserRouter } from 'react-router-dom';

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
