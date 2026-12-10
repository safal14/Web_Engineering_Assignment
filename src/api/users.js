const BASE_URL = import.meta.env.VITE_API_URL ?? 'https://jsonplfdfvaceholder.typicode.com';

async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!response.ok) throw new Error(`Request failed (HTTP ${response.status})`);
  return response.json();
}

export const fetchUsers = () => request('/users');
export const fetchUser = (id) => request(`/users/${id}`);
export const createUser = (body) => request('/users', {
  method: 'POST',
  body: JSON.stringify(body),
});
