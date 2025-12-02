import React from 'react';
import { Plus } from 'lucide-react';
import SearchBar from '@/components/SearchBar';
import ViewToggle from '@/components/ViewToggle';

interface UsersToolbarProps {
  onAddUser: () => void;
}

const UsersToolbar: React.FC<UsersToolbarProps> = ({ onAddUser }) => {
  return (
    <div className="p-4 border-b border-slate-200">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full sm:w-auto">
          <SearchBar />
          <ViewToggle />
        </div>
        <button 
          onClick={onAddUser}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium transition-colors shadow-md shadow-blue-500/30"
        >
          <Plus className="w-4 h-4" />
          <span>Add User</span>
        </button>
      </div>
    </div>
  );
};

export default UsersToolbar;