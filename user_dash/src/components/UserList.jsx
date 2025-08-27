import React, { useMemo } from 'react';
import { memo } from 'react';

const UserList = memo(({ users, onSelect }) => {
  
  const sortedUsers = useMemo(() => {
    if (!Array.isArray(users)) return [];
    return [...users].sort((a, b) => a.name.localeCompare(b.name));
  }, [users]);

  
  if (sortedUsers.length === 0) {
    return <p>No users to display.</p>;
  }

  return (
    <ul>
      {sortedUsers.map(user => (
        <li key={user.id} onClick={() => onSelect(user)}>
          {user.name} ({user.username})
        </li>
      ))}
    </ul>
  );
});

export default UserList;
