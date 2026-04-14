import React from 'react';
import { createRoot } from 'react-dom/client';
import DesignSystem from '../DesignSystem.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <DesignSystem />
  </React.StrictMode>
);
