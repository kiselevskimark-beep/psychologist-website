import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { App } from './App';
import './fonts';
import './styles.css';

createRoot(document.getElementById('root')!).render(<MemoryRouter initialEntries={['/ru/']}><App /></MemoryRouter>);
