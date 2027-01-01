import { Link } from 'react-router-dom';
import PageShell from '../components/PageShell';
import ActionButton from '../components/ui/ActionButton';

export default function NotFoundPage() {
  return (
    <PageShell
      title="Page Not Found"
      description="The page you requested does not exist."
      heading="Page not found"
      subtitle="This route does not exist."
      robots="noindex, nofollow"
      breadcrumbs={[
        { label: 'Home', to: '/' },
        { label: '404' },
      ]}
    >
      <ActionButton as={Link} to="/" variant="secondary" className="btn btn-secondary">
        Back to Home
      </ActionButton>
    </PageShell>
  );
}
