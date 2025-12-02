import React from 'react';
import { User } from '@/services/api';
import { Edit2, Trash2, Mail } from 'lucide-react';

interface UserTableProps {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

const UserTable: React.FC<UserTableProps> = ({ users, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="text-left px-3 py-2 text-xs font-medium text-slate-600 uppercase tracking-wider">
                User
              </th>
              <th className="text-left px-3 py-2 text-xs font-medium text-slate-600 uppercase tracking-wider">
                Email
              </th>
              <th className="text-left px-3 py-2 text-xs font-medium text-slate-600 uppercase tracking-wider">
                Status
              </th>
              <th className="text-right px-3 py-2 text-xs font-medium text-slate-600 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-3 py-2">
                  <div className="flex items-center gap-2">
                    <img
                      src={user.avatar}
                      alt={`${user.first_name} ${user.last_name}`}
                      className="w-6 h-6 rounded-full object-cover ring-1 ring-slate-100"
                    />
                    <div>
                      <p className="text-xs font-medium text-slate-900">
                        {user.first_name} {user.last_name}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-2">
                  <div className="flex items-center gap-1 text-slate-600">
                    <Mail className="w-3 h-3" />
                    <span className="text-xs">{user.email}</span>
                  </div>
                </td>
                <td className="px-3 py-2">
                  <span className="inline-block px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-medium rounded-full">
                    Active
                  </span>
                </td>
                <td className="px-3 py-2">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => onEdit(user)}
                      className="p-1 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                      title="Edit user"
                    >
                      <Edit2 className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => onDelete(user)}
                      className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                      title="Delete user"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserTable;