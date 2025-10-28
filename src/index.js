// In index.js (or main entry point)
import React from 'react';
import ReactDOM from 'react-dom/client'; // or 'react-dom'
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App /> 
  </React.StrictMode>
);