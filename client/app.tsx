import { createRoot } from 'react-dom/client';
import { App } from './app/App';
import './style.css'

// Clear the existing HTML content
document.body.innerHTML = '<div id="app"></div>';
const container = document.getElementById('app');
// Render your React component instead
if (!container) throw new Error('Cannot find element with id app');
const root = createRoot(container);
root.render(<App />)



