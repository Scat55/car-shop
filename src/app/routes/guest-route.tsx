import { selectUser } from '@/entities/user';
import { useAppSelector } from '@/shared/store';
import { Navigate } from 'react-router';

export function GuestRoute({ children }: { children: React.ReactNode }) {
  const user = useAppSelector(selectUser);

  if (user) {
    return <Navigate to="/catalog" replace />;
  }

  return children;
}
