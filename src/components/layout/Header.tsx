import React from 'react';
import { useAppStore } from '@/store';

export function Header() {
  const { users, companies, currentUser, currentCompanyId, setCurrentUser, setCurrentCompany } = useAppStore();

  return (
    <header className="h-16 border-b bg-white flex items-center justify-between px-6 sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold text-slate-900">
          {/* We can put page title here if we want, or leave it for the page component */}
        </h1>
      </div>

      <div className="flex items-center gap-4">
        {/* Demo Switchers */}
        <div className="flex items-center gap-2 text-sm">
          <span className="text-slate-500 font-medium">Demo User:</span>
          <select 
            className="border-slate-200 rounded-md text-sm py-1 pl-2 pr-8 focus:ring-emerald-500 focus:border-emerald-500"
            value={currentUser?.id || ''}
            onChange={(e) => setCurrentUser(e.target.value)}
          >
            {users.map(u => (
              <option key={u.id} value={u.id}>{u.name} ({u.role})</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <span className="text-slate-500 font-medium">Company:</span>
          <select 
            className="border-slate-200 rounded-md text-sm py-1 pl-2 pr-8 focus:ring-emerald-500 focus:border-emerald-500"
            value={currentCompanyId || ''}
            onChange={(e) => setCurrentCompany(e.target.value)}
            disabled={currentUser?.role === 'Company Owner'} // Owners are locked to their company in this simple demo
          >
            {companies.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
}
