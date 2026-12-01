import { CarPage } from '@/pages/car';
import { CatalogPage } from '@/pages/catalog';
import { NotFoundPage } from '@/pages/not-found';
import { Navigate, Route, Routes } from 'react-router';
import { Layout } from '../layouts';
import { AuthPage } from '@/pages/auth';

export function AppRouter() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/catalog" replace />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/cars/:id" element={<CarPage />} />
      </Route>
      <Route path="/auth" element={<AuthPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
