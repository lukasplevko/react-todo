import { createRoot } from 'react-dom/client';
import { App } from './app/App';
import './style.css'

const container = document.getElementById('app');
if (!container) throw new Error('Cannot find element with id app');
const root = createRoot(container);
root.render(<App />)



