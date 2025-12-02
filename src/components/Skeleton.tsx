import React from 'react';

export const UserCardSkeleton: React.FC = () => (
  <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden animate-pulse">
    <div className="h-24 bg-slate-200" />
    <div className="px-6 pb-6 -mt-12 relative">
      <div className="w-24 h-24 rounded-2xl bg-slate-300 border-4 border-white mx-auto" />
      <div className="text-center mt-4 space-y-3">
        <div className="h-5 bg-slate-200 rounded w-32 mx-auto" />
        <div className="h-4 bg-slate-200 rounded w-40 mx-auto" />
        <div className="h-6 bg-slate-200 rounded-full w-16 mx-auto" />
      </div>
      <div className="flex items-center justify-center gap-2 mt-5 pt-5 border-t border-slate-100">
        <div className="h-10 bg-slate-200 rounded-xl w-20" />
        <div className="h-10 bg-slate-200 rounded-xl w-20" />
      </div>
    </div>
  </div>
);

export const UserListSkeleton: React.FC = () => (
  <div className="bg-white rounded-xl border border-slate-200 p-4 animate-pulse">
    <div className="flex items-center gap-4">
      <div className="w-14 h-14 rounded-xl bg-slate-200" />
      <div className="flex-1 space-y-2">
        <div className="h-5 bg-slate-200 rounded w-40" />
        <div className="h-4 bg-slate-200 rounded w-56" />
      </div>
      <div className="flex gap-2">
        <div className="w-8 h-8 bg-slate-200 rounded-lg" />
        <div className="w-8 h-8 bg-slate-200 rounded-lg" />
      </div>
    </div>
  </div>
);

export const SkeletonGrid: React.FC<{ count?: number; mode?: 'card' | 'list' }> = ({ count = 6, mode = 'card' }) => (
  <div className={mode === 'card' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
    {Array.from({ length: count }).map((_, i) => (
      mode === 'card' ? <UserCardSkeleton key={i} /> : <UserListSkeleton key={i} />
    ))}
  </div>
);
