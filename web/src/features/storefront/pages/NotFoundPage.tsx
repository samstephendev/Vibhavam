import { Compass } from 'lucide-react';
import Button from '../../../components/Button';
import EmptyState from '../../../components/EmptyState';

export default function NotFoundPage() {
  return (
    <div className="container-page pt-10">
      <EmptyState
        icon={<Compass className="h-6 w-6" />}
        title="Page not found"
        text="The page you are looking for doesn’t exist or has moved."
        action={<Button to="/">Back to home</Button>}
      />
    </div>
  );
}
