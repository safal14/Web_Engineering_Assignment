import { Link } from 'react-router-dom';
import { Button, Card } from '../components/ui';

export default function NotFound() {
  return (
    <Card className="mx-auto max-w-md text-center">
      <h1 className="mb-2 text-4xl font-bold">404</h1>
      <p className="mb-4 text-muted">That page doesn't exist.</p>
      <Link to="/">
        <Button>Go home</Button>
      </Link>
    </Card>
  );
}