import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/sora';
import '@fontsource-variable/inter';
import App from './App.jsx';
import './styles.css';
import './showcase.css';

createRoot(document.getElementById('root')).render(<App />);
