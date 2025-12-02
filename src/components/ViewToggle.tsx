import React from 'react';
import { LayoutGrid, Table } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setViewMode } from '@/store/slices/usersSlice';

const ViewToggle: React.FC = () => {
  const dispatch = useAppDispatch();
  const { viewMode } = useAppSelector((state) => state.users);

  return (
    <div className="flex items-center bg-slate-100 rounded-md p-0.5">
      <button
        onClick={() => dispatch(setViewMode('card'))}
        className={`flex items-center gap-1.5 px-2 py-1 rounded-sm transition-all ${
          viewMode === 'card'
            ? 'bg-white text-blue-600 shadow-sm'
            : 'text-slate-500 hover:text-slate-700'
        }`}
      >
        <LayoutGrid className="w-3 h-3" />
        <span className="text-xs font-medium hidden sm:inline">Card</span>
      </button>
      <button
        onClick={() => dispatch(setViewMode('list'))}
        className={`flex items-center gap-1.5 px-2 py-1 rounded-sm transition-all ${
          viewMode === 'list'
            ? 'bg-white text-blue-600 shadow-sm'
            : 'text-slate-500 hover:text-slate-700'
        }`}
      >
        <Table className="w-3 h-3" />
        <span className="text-xs font-medium hidden sm:inline">Table</span>
      </button>
    </div>
  );
};

export default ViewToggle;
