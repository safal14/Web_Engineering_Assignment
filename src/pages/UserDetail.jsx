import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button, Card } from '../components/ui';

export default function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('User not found');
        return res.json();
      })
      .then(setUser)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="text-muted">Loading…</p>;

  if (error || !user) {
    return (
      <Card role="alert">
        <p className="mb-4">{error || 'User not found.'}</p>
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