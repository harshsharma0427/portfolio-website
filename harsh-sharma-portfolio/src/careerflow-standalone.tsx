import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import CareerFlowCaseStudy from './components/case-study/CareerFlowCaseStudy';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CareerFlowCaseStudy standalone />
  </StrictMode>
);
