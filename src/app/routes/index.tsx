import { CarPage } from '@/pages/car';
import { CatalogPage } from '@/pages/catalog';
import { NotFoundPage } from '@/pages/not-found';
import { Navigate, Route, Routes } from 'react-router';
import { Layout } from '../layouts';
import { AuthPage } from '@/pages/auth';
import { GuestRoute } from './guest-route';

export function AppRouter() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/catalog" replace />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/cars/:id" element={<CarPage />} />
      </Route>
      <Route
        path="/auth"
        element={
          <GuestRoute>
            <AuthPage />
          </GuestRoute>
        }
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
