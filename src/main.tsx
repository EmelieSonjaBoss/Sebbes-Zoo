/**
 * Main Application Entry Point
 * 
 * This is the entry point for the React application. It renders the root App component
 * into the DOM element with ID 'root'. The application is wrapped in React's StrictMode
 * for additional development-time checks and warnings.
 * 
 * Dependencies:
 * - React 18 with createRoot API for concurrent features
 * - Global CSS styles from index.css
 * - Main App component with all providers and routing
 */

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
