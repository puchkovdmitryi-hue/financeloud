import React from 'react';
import { useAppStore } from '@/store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { AlertCircle, CheckCircle2, Clock, TrendingUp, DollarSign, FileText, Briefcase } from 'lucide-react';

export function Dashboard() {
  const { currentCompanyId, companies, readinessItems, deals, kpis, obligations } = useAppStore();
  
  const company = companies.find(c => c.id === currentCompanyId);
  const companyReadiness = readinessItems.filter(r => r.companyId === currentCompanyId);
  const companyDeals = deals.filter(d => d.companyId === currentCompanyId);
  const companyKPIs = kpis.filter(k => k.companyId === currentCompanyId);
  const companyObligations = obligations.filter(o => o.companyId === currentCompanyId);

  if (!company) return <div>No company selected</div>;

  const completedReadiness = companyReadiness.filter(r => r.status === 'Complete').length;
  const readinessScore = companyReadiness.length > 0 ? Math.round((completedReadiness / companyReadiness.length) * 100) : 0;

  const activeDeals = companyDeals.filter(d => !['Funded', 'Rejected', 'Paused'].includes(d.status));
  const pendingObligations = companyObligations.filter(o => o.status === 'Pending' || o.status === 'Overdue');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
          <p className="text-slate-500 mt-1">Overview for {company.name}</p>
        </div>
        <Badge variant="outline" className="text-sm px-3 py-1">
          {company.stage} • {company.industry}
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Readiness Score</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{readinessScore}%</div>
            <Progress value={readinessScore} className="mt-2" />
            <p className="text-xs text-slate-500 mt-2">{completedReadiness} of {companyReadiness.length} items complete</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Deals</CardTitle>
            <Briefcase className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeDeals.length}</div>
            <p className="text-xs text-slate-500 mt-2">
              Targeting ${(activeDeals.reduce((acc, d) => acc + d.targetAmount, 0) / 1000000).toFixed(1)}M
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Obligations</CardTitle>
            <AlertCircle className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingObligations.length}</div>
            <p className="text-xs text-slate-500 mt-2">
              {pendingObligations.filter(o => o.status === 'Overdue').length} overdue
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${(company.monthlyRevenue / 1000).toFixed(0)}k</div>
            <p className="text-xs text-slate-500 mt-2">
              ${(company.annualRevenue / 1000000).toFixed(1)}M ARR
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Top Funding Recommendations</CardTitle>
            <CardDescription>Based on current profile and metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Simple mock recommendations based on stage */}
              {company.stage === 'Series A' && (
                <>
                  <div className="flex items-start gap-4">
                    <div className="bg-emerald-100 p-2 rounded-full"><TrendingUp className="h-4 w-4 text-emerald-700" /></div>
                    <div>
                      <h4 className="font-semibold text-sm">Venture Capital (Series A)</h4>
                      <p className="text-sm text-slate-500">Strong ARR and growth metrics support a priced equity round.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 p-2 rounded-full"><DollarSign className="h-4 w-4 text-blue-700" /></div>
                    <div>
                      <h4 className="font-semibold text-sm">Venture Debt</h4>
                      <p className="text-sm text-slate-500">Extend runway with less dilution, leveraging recurring revenue.</p>
                    </div>
                  </div>
                </>
              )}
              {company.stage === 'Mature' && (
                <>
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 p-2 rounded-full"><DollarSign className="h-4 w-4 text-blue-700" /></div>
                    <div>
                      <h4 className="font-semibold text-sm">Working Capital Loan</h4>
                      <p className="text-sm text-slate-500">Asset-backed financing suitable for manufacturing expansion.</p>
                    </div>
                  </div>
                </>
              )}
              {company.stage === 'Seed' && (
                <>
                  <div className="flex items-start gap-4">
                    <div className="bg-purple-100 p-2 rounded-full"><TrendingUp className="h-4 w-4 text-purple-700" /></div>
                    <div>
                      <h4 className="font-semibold text-sm">Angel / SAFE</h4>
                      <p className="text-sm text-slate-500">Fastest route to secure inventory capital for holiday season.</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Key KPIs</CardTitle>
            <CardDescription>Tracked metrics for {company.name}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {companyKPIs.length > 0 ? companyKPIs.map(kpi => (
                <div key={kpi.id} className="flex items-center justify-between border-b pb-2 last:border-0 last:pb-0">
                  <div>
                    <p className="font-medium text-sm">{kpi.name}</p>
                    <p className="text-xs text-slate-500">Target: {kpi.target}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-sm">{kpi.actual}</p>
                    <Badge variant="secondary" className="mt-1">{kpi.frequency}</Badge>
                  </div>
                </div>
              )) : (
                <p className="text-sm text-slate-500">No KPIs defined yet.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


