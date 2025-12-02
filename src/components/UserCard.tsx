import React from 'react';
import { User } from '@/services/api';
import { Edit2, Trash2, Mail, Phone, Calendar, Briefcase } from 'lucide-react';

interface UserCardProps {
  user: User;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

const UserCard: React.FC<UserCardProps> = ({ user, onEdit, onDelete }) => {
  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'active': return 'bg-emerald-100 text-emerald-700';
      case 'inactive': return 'bg-red-100 text-red-700';
      case 'pending': return 'bg-amber-100 text-amber-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="group perspective-1000 h-48 w-full">
      <div className="relative w-full h-full transition-transform duration-500 transform-style-preserve-3d group-hover:rotate-y-180">
        {/* Front Side - Photo */}
        <div className="absolute inset-0 w-full h-full backface-hidden rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
          <div className="relative w-full h-full">
            <img
              src={user.avatar}
              alt={`${user.first_name} ${user.last_name}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
            <div className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(user.status)}`}>
              {user.status || 'Active'}
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
              <h3 className="text-sm font-bold">{user.first_name} {user.last_name}</h3>
              <p className="text-xs opacity-90">{user.job_title}</p>
            </div>
          </div>
        </div>

        {/* Back Side - Details */}
        <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 rounded-xl overflow-hidden shadow-lg">
          <div className="w-full h-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-4 flex flex-col justify-between text-white">
            <div>
              <h3 className="text-sm font-bold mb-1">{user.first_name} {user.last_name}</h3>
              <p className="text-xs opacity-90 mb-2">{user.department}</p>
              
              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-2">
                  <Mail className="w-3 h-3" />
                  <span className="truncate">{user.email}</span>
                </div>
                {user.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="w-3 h-3" />
                    <span>{user.phone}</span>
                  </div>
                )}
                {user.join_date && (
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3 h-3" />
                    <span>Joined {new Date(user.join_date).toLocaleDateString()}</span>
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => onEdit(user)}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg transition-all duration-200"
              >
                <Edit2 className="w-3 h-3" />
                <span className="text-xs font-medium">Edit</span>
              </button>
              <button
                onClick={() => onDelete(user)}
                className="flex items-center justify-center px-3 py-2 bg-red-500/20 hover:bg-red-500/30 backdrop-blur-sm rounded-lg transition-all duration-200"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
