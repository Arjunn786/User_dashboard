import React from 'react';

export default function UserDetails({ user }) {
  if (!user) return <p>Select a user to see details</p>;

  return (
    <div>
      <h3>{user.name}</h3>
      <p><strong>Username:</strong> {user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>
    </div>
  );
}
