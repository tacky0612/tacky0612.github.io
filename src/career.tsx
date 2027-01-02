import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import Layout from './components/layout/Layout/Layout';
import CareerPage from './pages/CareerPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Layout current="career">
      <CareerPage />
    </Layout>
  </StrictMode>
);
