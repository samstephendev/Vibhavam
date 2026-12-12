import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../lib/auth';
import type { Role } from '../lib/types';
import EmptyState from './EmptyState';
import Button from './Button';
import { ShieldAlert } from 'lucide-react';

/** Front-end guard only, for a better experience. The PHP API enforces roles too. */
export default function RequireRole({ roles, children }: { roles: Role[]; children: ReactNode }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) return <Navigate to={`/login?next=${encodeURIComponent(location.pathname)}`} replace />;
  if (!roles.includes(user.role)) {
    return (
      <div className="container-page py-16">
        <EmptyState
          icon={<ShieldAlert className="h-6 w-6" />}
          title="No access"
          text="Your account cannot open this area. Sign in with a different account."
          action={<Button to="/">Back to the store</Button>}
        />
      </div>
    );
  }
  return <>{children}</>;
}
