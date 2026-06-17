import { createRoot } from 'react-dom/client';
import App from './App';
import 'page-flip/src/Style/stPageFlip.css';
import './styles/global.css';

createRoot(document.getElementById('root')!).render(<App />);
