// import { createRoot } from 'react-dom/client';
// import { Home } from './pages/Home';
// import './index.css';
// createRoot(document.getElementById('root')).render(<Home />);
import { createRoot } from 'react-dom/client';
import { Home } from './pages/Home';
import './index.css';

// Restore the saved theme before React draws the page
try {
  if (localStorage.getItem('theme') === 'dark') {
    document.documentElement.dataset.theme = 'dark';
  }
} catch (e) {}

createRoot(document.getElementById('root')).render(<Home />);
