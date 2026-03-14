import React from 'react';
import { useAppStore } from '@/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { AlertCircle, CheckCircle2, Clock, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function KPIObligations() {
  const { currentCompanyId, kpis, obligations } = useAppStore();
  
  const companyKPIs = kpis.filter(k => k.companyId === currentCompanyId);
  const companyObligations = obligations.filter(o => o.companyId === currentCompanyId);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">KPIs & Obligations</h1>
        <p className="text-slate-500 mt-1">Monitor performance metrics and post-funding compliance.</p>
      </div>

      {/* KPIs Section */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-slate-800">Key Performance Indicators</h2>
          <Button variant="outline" size="sm"><Plus className="h-4 w-4 mr-2" /> Add KPI</Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {companyKPIs.map(kpi => {
            // Simple mock logic for status
            const isGood = kpi.actual.replace(/[^0-9.]/g, '') >= kpi.target.replace(/[^0-9.]/g, '');
            
            return (
              <Card key={kpi.id} className={isGood ? "border-emerald-200" : "border-amber-200"}>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-sm font-medium text-slate-500 uppercase tracking-wider">{kpi.name}</CardTitle>
                    <Badge variant="outline" className="text-xs">{kpi.frequency}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-end gap-2">
                    <span className="text-3xl font-bold text-slate-900">{kpi.actual}</span>
                    <span className="text-sm text-slate-500 mb-1">/ {kpi.target}</span>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-xs">
                    {isGood ? (
                      <span className="text-emerald-600 flex items-center gap-1"><CheckCircle2 className="h-3 w-3" /> On Target</span>
                    ) : (
                      <span className="text-amber-600 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> Below Target</span>
                    )}
                    <span className="text-slate-400 ml-auto">Owner: {kpi.owner}</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
          {companyKPIs.length === 0 && (
            <div className="col-span-3 p-8 text-center border-2 border-dashed rounded-xl text-slate-500">
              No KPIs defined yet.
            </div>
          )}
        </div>
      </section>

      {/* Obligations Section */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-slate-800">Post-Funding Obligations</h2>
          <Button variant="outline" size="sm"><Plus className="h-4 w-4 mr-2" /> Add Obligation</Button>
        </div>

        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Notes</TableHead>
                <TableHead>Recurrence</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {companyObligations.length > 0 ? companyObligations.map(ob => {
                const isOverdue = new Date(ob.dueDate) < new Date() && ob.status !== 'Completed';
                
                return (
                  <TableRow key={ob.id}>
                    <TableCell className="font-medium">{ob.type}</TableCell>
                    <TableCell className="text-slate-600">{ob.notes}</TableCell>
                    <TableCell><Badge variant="secondary">{ob.recurrence}</Badge></TableCell>
                    <TableCell className={isOverdue ? "text-red-600 font-medium" : ""}>
                      {new Date(ob.dueDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      {ob.status === 'Completed' ? (
                        <Badge variant="success" className="flex w-fit items-center gap-1"><CheckCircle2 className="h-3 w-3" /> Completed</Badge>
                      ) : isOverdue ? (
                        <Badge variant="destructive" className="flex w-fit items-center gap-1"><AlertCircle className="h-3 w-3" /> Overdue</Badge>
                      ) : (
                        <Badge variant="warning" className="flex w-fit items-center gap-1"><Clock className="h-3 w-3" /> Pending</Badge>
                      )}
                    </TableCell>
                  </TableRow>
                );
              }) : (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-slate-500">
                    No obligations tracked.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Card>
      </section>
    </div>
  );
}
