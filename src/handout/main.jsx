import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Handout from './Handout.jsx';
import './handout.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Handout />
  </StrictMode>,
);
