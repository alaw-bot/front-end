import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx'; // FIX: Added .jsx extension to resolve the path
import './index.css';
import { AuthProvider } from './context/AuthContext.jsx'; // FIX: Added .jsx extension to resolve the path

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);

