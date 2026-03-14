import React from 'react';
import { useAppStore } from '@/store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function CompanyProfile() {
  const { currentCompanyId, companies, updateCompany, currentUser } = useAppStore();
  const company = companies.find(c => c.id === currentCompanyId);

  if (!company) return <div>No company selected</div>;

  const isEditable = currentUser?.role === 'Admin' || currentUser?.role === 'Company Owner';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    let parsedValue: any = value;
    if (type === 'number') parsedValue = Number(value);
    if (type === 'checkbox') parsedValue = (e.target as HTMLInputElement).checked;

    updateCompany({
      ...company,
      [name]: parsedValue
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Company Profile</h1>
        <p className="text-slate-500 mt-1">Manage core details and metrics for {company.name}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>General company details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Company Name</label>
              <Input name="name" value={company.name} onChange={handleChange} disabled={!isEditable} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Country</label>
                <Input name="country" value={company.country} onChange={handleChange} disabled={!isEditable} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Industry</label>
                <Input name="industry" value={company.industry} onChange={handleChange} disabled={!isEditable} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Stage</label>
                <select 
                  name="stage" 
                  value={company.stage} 
                  onChange={handleChange} 
                  disabled={!isEditable}
                  className="flex h-9 w-full rounded-md border border-slate-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {['Idea', 'Pre-Seed', 'Seed', 'Series A', 'Series B', 'Series C+', 'Growth', 'Mature'].map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Business Model</label>
                <select 
                  name="businessModel" 
                  value={company.businessModel} 
                  onChange={handleChange} 
                  disabled={!isEditable}
                  className="flex h-9 w-full rounded-md border border-slate-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {['B2B SaaS', 'B2C', 'Marketplace', 'E-commerce', 'Manufacturing', 'Services', 'Other'].map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Employees</label>
              <Input type="number" name="employees" value={company.employees} onChange={handleChange} disabled={!isEditable} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Financials & Funding</CardTitle>
            <CardDescription>Revenue and capital requirements</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Annual Revenue ($)</label>
                <Input type="number" name="annualRevenue" value={company.annualRevenue} onChange={handleChange} disabled={!isEditable} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Monthly Revenue ($)</label>
                <Input type="number" name="monthlyRevenue" value={company.monthlyRevenue} onChange={handleChange} disabled={!isEditable} />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Existing Debt ($)</label>
              <Input type="number" name="existingDebt" value={company.existingDebt} onChange={handleChange} disabled={!isEditable} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Amount Needed ($)</label>
              <Input type="number" name="amountNeeded" value={company.amountNeeded} onChange={handleChange} disabled={!isEditable} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Fundraising Goal</label>
              <Input name="fundraisingGoal" value={company.fundraisingGoal} onChange={handleChange} disabled={!isEditable} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Use of Proceeds</label>
              <Input name="useOfProceeds" value={company.useOfProceeds} onChange={handleChange} disabled={!isEditable} />
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Profile Characteristics</CardTitle>
            <CardDescription>Used by the Funding Navigator to assess options</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Willingness to Dilute</label>
                <select 
                  name="willingnessToDilute" 
                  value={company.willingnessToDilute} 
                  onChange={handleChange} 
                  disabled={!isEditable}
                  className="flex h-9 w-full rounded-md border border-slate-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {['High', 'Medium', 'Low', 'None'].map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              
              <div className="flex items-center space-x-2 pt-8">
                <input 
                  type="checkbox" 
                  id="recurringRevenue" 
                  name="recurringRevenue" 
                  checked={company.recurringRevenue} 
                  onChange={handleChange} 
                  disabled={!isEditable}
                  className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
                />
                <label htmlFor="recurringRevenue" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  Recurring Revenue
                </label>
              </div>

              <div className="flex items-center space-x-2 pt-8">
                <input 
                  type="checkbox" 
                  id="collateralAssets" 
                  name="collateralAssets" 
                  checked={company.collateralAssets} 
                  onChange={handleChange} 
                  disabled={!isEditable}
                  className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
                />
                <label htmlFor="collateralAssets" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  Collateral / Assets
                </label>
              </div>

              <div className="flex items-center space-x-2 pt-8">
                <input 
                  type="checkbox" 
                  id="contractsBacklog" 
                  name="contractsBacklog" 
                  checked={company.contractsBacklog} 
                  onChange={handleChange} 
                  disabled={!isEditable}
                  className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
                />
                <label htmlFor="contractsBacklog" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  Contracts Backlog
                </label>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
