import { Link, useParams } from 'react-router-dom';
import { Button, Card } from '../components/ui';
import { useUser } from '../hooks/useUsers.js';

export default function UserDetail() {
  const { id } = useParams();
  const { data: user, isPending, isError, error } = useUser(id);

  if (isPending) return <p className="text-muted" role="status">Loading user…</p>;

  if (isError || !user) {
    return (
      <Card role="alert">
        <p className="mb-4">{error?.message || 'User not found.'}</p>
        <Link to="/users">
          <Button variant="ghost">Back to users</Button>
        </Link>
      </Card>
    );
  }

  return (
    <Card>
      <h1 className="mb-2 text-3xl font-bold">{user.name}</h1>
      <p className="text-muted">{user.email}</p>
      <p className="text-muted">{user.phone}</p>
      <p className="mb-4 text-muted">{user.company?.name}</p>
      <Link to="/users">
        <Button variant="ghost">Back to users</Button>
      </Link>
    </Card>
  );
}
