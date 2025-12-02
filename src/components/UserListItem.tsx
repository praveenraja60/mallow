import React from 'react';
import { User } from '@/services/api';
import { Edit2, Trash2, Mail, MoreVertical } from 'lucide-react';

interface UserListItemProps {
  user: User;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

const UserListItem: React.FC<UserListItemProps> = ({ user, onEdit, onDelete }) => {
  return (
    <div className="group bg-white rounded-xl border border-slate-200 p-4 hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-200">
      <div className="flex items-center gap-4">
        <img
          src={user.avatar}
          alt={`${user.first_name} ${user.last_name}`}
          className="w-14 h-14 rounded-xl object-cover ring-2 ring-slate-100"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-slate-900 truncate">
              {user.first_name} {user.last_name}
            </h3>
            <span className="hidden sm:inline-block px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-medium rounded-full">
              Active
            </span>
          </div>
          <div className="flex items-center gap-1 mt-1 text-slate-500">
            <Mail className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="text-sm truncate">{user.email}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit(user)}
            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Edit user"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(user)}
            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Delete user"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserListItem;
