import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

console.log('App starting...');

const rootElement = document.getElementById('root');
if (!rootElement) {
  console.error("Could not find root element to mount to");
} else {
  try {
    const root = ReactDOM.createRoot(rootElement);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
    console.log('App mounted successfully');
  } catch (err) {
    console.error('Error mounting React app:', err);
    rootElement.innerHTML = '<div style="color:red; padding: 20px;">Failed to load application. See console for details.</div>';
  }
}