import React, { useState } from 'react';
import { UserPlus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../Modal';
import { ThemeToggle } from '../ThemeToggle';

export const AdminStaffView: React.FC = () => {
  const {
    staff,
    toggleStaffPermission,
    toggleStaffRevoked,
    addStaffMember,
  } = useApp();

  const [addOpen, setAddOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [designation, setDesignation] = useState('Sales Executive');
  const [perms, setPerms] = useState({
    verifyDocs: false,
    manageLeads: true,
    payments: false,
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    addStaffMember({
      name,
      email,
      designation,
      permissions: perms,
    });
    setName('');
    setEmail('');
    setAddOpen(false);
  };

  return (
    <div className="flex flex-col">
      <header className="px-4 md:px-8 py-4 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-headline text-2xl font-bold text-light-on-surface dark:text-dark-on-surface">
            Staff &amp; Role Permissions
          </h1>
          <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Create staff accounts and grant or revoke module access in real time.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setAddOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-light-primary-container hover:bg-light-primary text-light-on-primary font-label text-sm font-bold whitespace-nowrap transition-colors"
          >
            <UserPlus className="w-4 h-4" aria-hidden="true" />
            <span>Add Staff Member</span>
          </button>
        </div>
      </header>

      <main className="p-4 md:p-8 max-w-6xl w-full">
        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant overflow-x-auto">
          <table className="w-full min-w-[820px] text-left border-collapse text-sm">
            <thead>
              <tr className="bg-light-surface-container-low dark:bg-dark-surface-container border-b border-light-outline-variant dark:border-dark-outline-variant font-label text-xs">
                <th className="px-4 py-3.5">Staff Member</th>
                <th className="px-4 py-3.5">Designation</th>
                <th className="px-4 py-3.5">2FA Status</th>
                <th className="px-4 py-3.5">Verify Docs</th>
                <th className="px-4 py-3.5">Manage Leads</th>
                <th className="px-4 py-3.5">Payments</th>
                <th className="px-4 py-3.5">Access</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant/60 dark:divide-dark-outline-variant">
              {staff.map((member) => (
                <tr
                  key={member.id}
                  className={member.revoked ? 'opacity-55' : ''}
                >
                  <td className="px-4 py-4">
                    <div className="flex flex-col">
                      <span className="font-title font-bold text-light-on-surface dark:text-dark-on-surface">
                        {member.name}
                      </span>
                      <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {member.email}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-4">{member.designation}</td>
                  <td className="px-4 py-4">
                    <span
                      className={`text-xs font-label font-bold ${
                        member.twoFactorActive
                          ? 'text-success dark:text-emerald-400'
                          : 'text-warning dark:text-amber-400'
                      }`}
                    >
                      {member.twoFactorActive ? '2FA Active' : '2FA Pending'}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <input
                      type="checkbox"
                      checked={member.permissions.verifyDocs}
                      disabled={member.revoked}
                      aria-label={`Verify Docs for ${member.name}`}
                      onChange={() =>
                        toggleStaffPermission(member.id, 'verifyDocs')
                      }
                      className="rounded border-light-outline-variant text-light-primary-container focus:ring-gold"
                    />
                  </td>
                  <td className="px-4 py-4">
                    <input
                      type="checkbox"
                      checked={member.permissions.manageLeads}
                      disabled={member.revoked}
                      aria-label={`Manage Leads for ${member.name}`}
                      onChange={() =>
                        toggleStaffPermission(member.id, 'manageLeads')
                      }
                      className="rounded border-light-outline-variant text-light-primary-container focus:ring-gold"
                    />
                  </td>
                  <td className="px-4 py-4">
                    <input
                      type="checkbox"
                      checked={member.permissions.payments}
                      disabled={member.revoked}
                      aria-label={`Payments for ${member.name}`}
                      onChange={() =>
                        toggleStaffPermission(member.id, 'payments')
                      }
                      className="rounded border-light-outline-variant text-light-primary-container focus:ring-gold"
                    />
                  </td>
                  <td className="px-4 py-4">
                    <button
                      type="button"
                      onClick={() => toggleStaffRevoked(member.id)}
                      className={`text-xs font-label font-bold underline ${
                        member.revoked
                          ? 'text-success dark:text-emerald-400'
                          : 'text-light-error dark:text-dark-error'
                      }`}
                    >
                      {member.revoked ? 'Restore' : 'Revoke'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>

      <Modal
        open={addOpen}
        title="Add Staff Member"
        subtitle="New staff must enroll TOTP 2FA on first sign-in"
        onClose={() => setAddOpen(false)}
      >
        <form onSubmit={handleAdd} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1">
            <span className="text-xs font-label font-bold">Full Name</span>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Rohan Deshpande"
              className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2 text-sm"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-xs font-label font-bold">Work Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="rohan@estatebridge.in"
              className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2 text-sm"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-xs font-label font-bold">Designation</span>
            <select
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2 text-sm"
            >
              <option>Sales Executive</option>
              <option>Document Verifier</option>
              <option>Accountant</option>
              <option>Field Coordinator</option>
            </select>
          </label>
          <div className="flex flex-col gap-2 pt-1">
            <span className="text-xs font-label font-bold">Module Permissions</span>
            <div className="flex flex-wrap gap-4 text-xs">
              <label className="inline-flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={perms.verifyDocs}
                  onChange={(e) =>
                    setPerms((p) => ({ ...p, verifyDocs: e.target.checked }))
                  }
                />
                <span>Verify Docs</span>
              </label>
              <label className="inline-flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={perms.manageLeads}
                  onChange={(e) =>
                    setPerms((p) => ({ ...p, manageLeads: e.target.checked }))
                  }
                />
                <span>Manage Leads</span>
              </label>
              <label className="inline-flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={perms.payments}
                  onChange={(e) =>
                    setPerms((p) => ({ ...p, payments: e.target.checked }))
                  }
                />
                <span>Payments</span>
              </label>
            </div>
          </div>
          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-light-primary-container text-light-on-primary font-label text-sm font-bold"
          >
            Invite Staff Member
          </button>
        </form>
      </Modal>
    </div>
  );
};
