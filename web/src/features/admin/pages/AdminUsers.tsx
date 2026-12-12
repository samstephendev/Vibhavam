import { useState } from 'react';
import DataTable from '../../../components/dashboard/DataTable';
import FilterChips from '../../../components/dashboard/FilterChips';
import PageHeader from '../../../components/dashboard/PageHeader';
import StatusSelect from '../../../components/dashboard/StatusSelect';
import { useAuth } from '../../../lib/auth';
import { formatDate } from '../../../lib/date';
import { useUsers } from '../../../lib/mock/useMockData';
import type { Role } from '../../../lib/types';

const roles: Role[] = ['customer', 'vendor', 'admin'];

export default function AdminUsers() {
  const [users, setUsers] = useUsers();
  const { user: me } = useAuth();
  const [role, setRole] = useState('all');

  const update = (id: number, patch: { role?: Role; is_active?: boolean }) => setUsers((all) => all.map((u) => (u.id === id ? { ...u, ...patch } : u)));
  const rows = users.filter((u) => role === 'all' || u.role === role);

  return (
    <>
      <PageHeader title="Users" subtitle="Change roles or block an account. You cannot change your own account here." />
      <div className="mb-4"><FilterChips options={roles} value={role} onChange={setRole} /></div>
      <DataTable
        rows={rows}
        rowKey={(u) => u.id}
        columns={[
          { header: 'Name', cell: (u) => <div><p className="font-medium">{u.name}</p><p className="break-all text-xs text-ink-muted">{u.email}</p></div> },
          { header: 'Joined', cell: (u) => formatDate(u.created_at) },
          {
            header: 'Role',
            cell: (u) => u.id === me?.id ? <span className="text-sm">Admin (you)</span> : <StatusSelect name={`Role of ${u.name}`} value={u.role} options={roles} onChange={(r) => update(u.id, { role: r })} />,
          },
          {
            header: 'Active',
            className: 'text-center',
            cell: (u) => (
              <input type="checkbox" className="h-4 w-4 accent-primary" checked={u.is_active} disabled={u.id === me?.id} onChange={() => update(u.id, { is_active: !u.is_active })} aria-label={`${u.name} is active`} />
            ),
          },
        ]}
      />
    </>
  );
}
