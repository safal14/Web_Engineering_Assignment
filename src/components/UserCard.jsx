import { Link } from 'react-router-dom';
import { Card } from './ui';

export default function UserCard({ user }) {
  return (
    <Card className="h-full">
      <h2 className="text-lg font-semibold">
        <Link
          to={`/users/${user.id}`}
          className="hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
        >
          {user.name}
        </Link>
      </h2>
      <p className="text-muted">{user.email}</p>
      <p className="text-muted">{user.company?.name}</p>
    </Card>
  );
}