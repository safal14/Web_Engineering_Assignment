import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Card } from '../components/ui';

const features = [
  { title: 'Fast', text: 'Vite and React for instant feedback.' },
  { title: 'Themed', text: 'Light and dark mode via design tokens.' },
  { title: 'Responsive', text: 'Grid and Flexbox from 360px up.' },
];

export default function Home() {
  const [Devtools, setDevtools] = useState(null);

  async function loadDevtools() {
    const module = await import('@tanstack/react-query-devtools');
    setDevtools(() => module.ReactQueryDevtools);
  }

  return (
    <>
      <section className="flex flex-col items-start gap-6 py-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h1 className="mb-3 text-4xl font-bold">Welcome to frontend-lab</h1>
          <p className="mb-4 text-muted">
            A small app built with React, Tailwind and a token-based design system.
          </p>
          <Link to="/users">
            <Button>Browse users</Button>
          </Link>
        </div>
        <Card className="w-full md:w-72">Hero card placeholder</Card>
      </section>

      <section className="grid grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] gap-4">
        {features.map((f) => (
          <Card key={f.title}>
            <h2 className="mb-1 font-semibold">{f.title}</h2>
            <p className="text-muted">{f.text}</p>
          </Card>
        ))}
      </section>

      <section className="mt-6">
        <Button variant="ghost" onClick={loadDevtools} disabled={Boolean(Devtools)}>
          {Devtools ? 'Query tools loaded' : 'Load query tools'}
        </Button>
        {Devtools && <Devtools initialIsOpen />}
      </section>
    </>
  );
}
