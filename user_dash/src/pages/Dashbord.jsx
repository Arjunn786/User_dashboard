import React, { useState, useCallback, Suspense, lazy } from 'react';
import useUsers from "../hooks/useUsers.js";
import UserList from '../components/UserList.jsx';
import UserForm from '../components/UserForm.jsx';

const UserDetails = lazy(() => import('../components/UserDetails.jsx'));

export default function Dashboard() {
  const { users, isLoading, mutate } = useUsers();
  const [selectedUser, setSelectedUser] = useState(null);

  const handleSelectUser = useCallback(user => {
    setSelectedUser(user);
  }, []);

  const handleAddUser = useCallback(newUser => {
    const currentUsers = Array.isArray(users) ? users : [];
    mutate([...currentUsers, newUser], false);
  }, [users, mutate]);

  if (isLoading) return <p>Loading users...</p>;

  return (
    <div style={{ display: 'flex', gap: '2rem' }}>
      <div>
        <h2>User List</h2>
        <UserList users={users} onSelect={handleSelectUser} />
        <UserForm onAdd={handleAddUser} />
      </div>
      <Suspense fallback={<p>Loading details...</p>}>
        <UserDetails user={selectedUser} />
      </Suspense>
    </div>
  );
}
