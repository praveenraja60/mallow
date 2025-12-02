import React, { useEffect, useState, useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchAllUsers, createUser, updateUser, deleteUser } from '@/store/slices/usersSlice';
import { User } from '@/services/api';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import UserStats from '@/components/UserStats';
import UsersToolbar from '@/components/UsersToolbar';
import UsersList from '@/components/UsersList';
import Pagination from '@/components/Pagination';
import UserModal from '@/components/UserModal';
import DeleteModal from '@/components/DeleteModal';
import { toast } from 'sonner';
import { useAppContext } from '@/contexts/AppContext';

const UsersPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { allUsers, loading, searchQuery, viewMode, currentPage, perPage } = useAppSelector((state) => state.users);
  const { sidebarOpen } = useAppContext();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [userModal, setUserModal] = useState<{ open: boolean; user: User | null }>({ open: false, user: null });
  const [deleteModal, setDeleteModal] = useState<{ open: boolean; user: User | null }>({ open: false, user: null });
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => { dispatch(fetchAllUsers()); }, [dispatch]);

  const filteredUsers = useMemo(() => {
    if (!searchQuery) return allUsers;
    const q = searchQuery.toLowerCase();
    return allUsers.filter(u => u.first_name.toLowerCase().includes(q) || u.last_name.toLowerCase().includes(q));
  }, [allUsers, searchQuery]);

  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * perPage;
    return filteredUsers.slice(start, start + perPage);
  }, [filteredUsers, currentPage, perPage]);

  const handleCreate = async (data: { first_name: string; last_name: string; email: string; avatar?: string; job_title?: string; department?: string; phone?: string; status?: string }) => {
    setActionLoading(true);
    try { await dispatch(createUser(data)).unwrap(); toast.success('User created successfully!'); } 
    catch { toast.error('Failed to create user'); }
    setActionLoading(false);
  };

  const handleUpdate = async (data: { first_name: string; last_name: string; email: string; avatar?: string; job_title?: string; department?: string; phone?: string; status?: string }) => {
    if (!userModal.user) return;
    setActionLoading(true);
    try { await dispatch(updateUser({ id: userModal.user.id, userData: data })).unwrap(); toast.success('User updated successfully!'); } 
    catch { toast.error('Failed to update user'); }
    setActionLoading(false);
  };

  const handleDelete = async () => {
    if (!deleteModal.user) return;
    setActionLoading(true);
    try { await dispatch(deleteUser(deleteModal.user.id)).unwrap(); toast.success('User deleted successfully!'); } 
    catch { toast.error('Failed to delete user'); }
    setActionLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex">
      <Sidebar isOpen={mobileSidebarOpen} onClose={() => setMobileSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0 lg:ml-0">
        <Header onMenuClick={() => setMobileSidebarOpen(true)} title="Users" />
        <main className="flex-1 p-6 lg:p-8">
          <UserStats totalUsers={allUsers.length} />
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-white/20 shadow-lg">
            <UsersToolbar onAddUser={() => setUserModal({ open: true, user: null })} />
            <div className="p-6">
              <UsersList 
                users={paginatedUsers}
                loading={loading}
                viewMode={viewMode}
                onEdit={(user) => setUserModal({ open: true, user })}
                onDelete={(user) => setDeleteModal({ open: true, user })}
              />
              <Pagination totalItems={filteredUsers.length} itemsPerPage={perPage} />
            </div>
          </div>
        </main>
      </div>
      <UserModal 
        isOpen={userModal.open} 
        onClose={() => setUserModal({ open: false, user: null })} 
        onSubmit={userModal.user ? handleUpdate : handleCreate} 
        user={userModal.user} 
        loading={actionLoading} 
      />
      <DeleteModal 
        isOpen={deleteModal.open} 
        onClose={() => setDeleteModal({ open: false, user: null })} 
        onConfirm={handleDelete} 
        user={deleteModal.user} 
        loading={actionLoading} 
      />
    </div>
  );
};

export default UsersPage;
