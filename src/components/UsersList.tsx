import React from 'react';
import { Users } from 'lucide-react';
import { User } from '@/services/api';
import UserCard from '@/components/UserCard';
import UserTable from '@/components/UserTable';
import { SkeletonGrid } from '@/components/Skeleton';

interface UsersListProps {
  users: User[];
  loading: boolean;
  viewMode: 'list' | 'card';
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

const UsersList: React.FC<UsersListProps> = ({ 
  users, 
  loading, 
  viewMode, 
  onEdit, 
  onDelete 
}) => {
  if (loading) {
    return <SkeletonGrid count={6} mode={viewMode} />;
  }

  if (users.length === 0) {
    return (
      <div className="text-center py-12">
        <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
        <h3 className="text-base font-semibold text-slate-900 mb-2">No users found</h3>
        <p className="text-sm text-slate-500">Try adjusting your search</p>
      </div>
    );
  }

  if (viewMode === 'card') {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        {users.map(user => (
          <UserCard 
            key={user.id} 
            user={user} 
            onEdit={onEdit} 
            onDelete={onDelete} 
          />
        ))}
      </div>
    );
  }

  return (
    <UserTable 
      users={users}
      onEdit={onEdit}
      onDelete={onDelete}
    />
  );
};

export default UsersList;