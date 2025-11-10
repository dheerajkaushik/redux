import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import './index.css';
import App from './App';
import { store } from './store'; // Import the store setup

// Get the root element from public/index.html (which you have already created)
const rootElement = document.getElementById('root');
const root = ReactDOM.createRoot(rootElement);

// Render the application
root.render(
  <React.StrictMode>
    {/* The Provider makes the Redux store available to any nested components */}
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);