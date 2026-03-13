import { useEffect, useState } from 'react';
import { getUsers } from '../services/userService';

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadUsers() {
    setLoading(true);
    setError('');

    try {
      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      setError(err.message || 'Something went wrong while fetching users.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let isMounted = true;

    async function fetchOnMount() {
      setLoading(true);
      setError('');
      try {
        const data = await getUsers();
        if (isMounted) {
          setUsers(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Something went wrong while fetching users.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchOnMount();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return <p className="users__status">Loading users...</p>;
  }

  if (error) {
    return (
      <section className="users">
        <h2 className="users__header">Users</h2>
        <p className="users__error">Error: {error}</p>
        <button className="users__retry" onClick={loadUsers} type="button">
          Retry
        </button>
      </section>
    );
  }

  return (
    <section className="users">
      <h2 className="users__header">Users</h2>
      <ul className="users__list">
        {users.map((user) => (
          <li className="users__item" key={user.id}>
            <strong className="users__name">{user.name}</strong>
            <span className="users__email">{user.email}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Users;
