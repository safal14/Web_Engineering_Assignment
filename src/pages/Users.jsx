import { useState } from 'react';
import UserCard from '../components/UserCard';
import { Button, Card } from '../components/ui';
import { useUsers, useCreateUser } from '../hooks/useUsers.js';
import { useUiStore } from '../store/ui.js';

export default function Users() {
  const { data: users = [], isPending, isError, error, refetch, isFetching } = useUsers();
  const view = useUiStore((state) => state.view);
  const search = useUiStore((state) => state.search);
  const setView = useUiStore((state) => state.setView);
  const setSearch = useUiStore((state) => state.setSearch);
  const createUser = useCreateUser();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email}`.toLowerCase().includes(search.trim().toLowerCase()),
  );

  function handleSubmit(event) {
    event.preventDefault();
    createUser.mutate({ name: name.trim(), email: email.trim() }, {
      onSuccess: () => {
        setName('');
        setEmail('');
      },
    });
  }

  if (isPending) return <p className="text-muted" role="status">Loading users…</p>;
  if (isError) return (
    <Card role="alert" className="space-y-3">
      <p>Failed to load users: {error.message}</p>
      <Button onClick={() => refetch()}>Retry</Button>
    </Card>
  );

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">Users</h1>
          {isFetching && <small className="text-muted" role="status">Refreshing…</small>}
        </div>
        <div className="flex gap-2" aria-label="User display mode">
          <Button variant={view === 'grid' ? 'primary' : 'ghost'} aria-pressed={view === 'grid'} onClick={() => setView('grid')}>Grid</Button>
          <Button variant={view === 'list' ? 'primary' : 'ghost'} aria-pressed={view === 'list'} onClick={() => setView('list')}>List</Button>
        </div>
      </div>

      <label className="block">
        <span className="mb-1 block text-sm font-medium">Search users</span>
        <input className="w-full rounded-card border border-line bg-surface px-3 py-2" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by name or email" />
      </label>

      <Card>
        <h2 className="mb-3 text-xl font-semibold">Add user</h2>
        <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
          <label className="grid gap-1 text-sm">Name
            <input required className="rounded-card border border-line bg-surface px-3 py-2" value={name} onChange={(event) => setName(event.target.value)} />
          </label>
          <label className="grid gap-1 text-sm">Email
            <input required type="email" className="rounded-card border border-line bg-surface px-3 py-2" value={email} onChange={(event) => setEmail(event.target.value)} />
          </label>
          <Button type="submit" disabled={createUser.isPending} className="self-end">
            {createUser.isPending ? 'Adding…' : 'Add user'}
          </Button>
        </form>
        {createUser.isError && <p className="mt-3 text-sm text-red-600" role="alert">Could not add user: {createUser.error.message}</p>}
        {createUser.isSuccess && <p className="mt-3 text-sm" role="status">User added to the current list.</p>}
      </Card>

      {filteredUsers.length === 0 ? <p className="text-muted">No users match your search.</p> : (
        <ul className={view === 'grid' ? 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3' : 'grid grid-cols-1 gap-3'}>
          {filteredUsers.map((user) => <li key={user.id}><UserCard user={user} /></li>)}
        </ul>
      )}
    </section>
  );
}
