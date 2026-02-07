import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Global error handler to catch initialization crashes
window.onerror = function (message, source, lineno, colno, error) {
  console.error("Global Error:", { message, source, lineno, colno, error });
  const root = document.getElementById('root');
  if (root && root.innerHTML === "") { // Only show if app hasn't rendered anything
    root.innerHTML = `
            <div style="padding: 20px; font-family: monospace; color: #333;">
                <h1 style="color: #ff4444;">Application Error</h1>
                <p>Wait! The app crashed before starting.</p>
                <div style="background: #f5f5f5; padding: 15px; border-radius: 4px; margin: 10px 0;">
                    <strong>Error:</strong> ${message}
                </div>
                <p>Check the browser console (F12) for more details.</p>
                <p>Did you restart the server after updating .env?</p>
            </div>
        `;
  }
};

try {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
  console.log("React app mounted.");
} catch (e) {
  console.error("Render Error:", e);
  const root = document.getElementById('root');
  if (root) root.innerHTML = "<h1>Render Error. Check Console.</h1>";
}
