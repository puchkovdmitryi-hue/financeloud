import React, { useState } from 'react';
import { useAppStore } from '@/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Plus, MoreHorizontal, Calendar } from 'lucide-react';

const STATUSES = ['Draft', 'Preparing', 'Submitted', 'In Review', 'Term Sheet', 'DD', 'Approved', 'Funded', 'Rejected', 'Paused'];

export function DealPipeline() {
  const { currentCompanyId, deals } = useAppStore();
  const companyDeals = deals.filter(d => d.companyId === currentCompanyId);

  // Group deals by status for Kanban view
  const columns = [
    { id: 'early', title: 'Preparation', statuses: ['Draft', 'Preparing', 'Submitted'] },
    { id: 'mid', title: 'Active Negotiation', statuses: ['In Review', 'Term Sheet', 'DD'] },
    { id: 'late', title: 'Closing', statuses: ['Approved', 'Funded'] },
    { id: 'inactive', title: 'Inactive', statuses: ['Rejected', 'Paused'] },
  ];

  return (
    <div className="space-y-6 h-[calc(100vh-120px)] flex flex-col">
      <div className="flex justify-between items-end shrink-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Deal Pipeline</h1>
          <p className="text-slate-500 mt-1">Manage active financing opportunities.</p>
        </div>
        <Button><Plus className="h-4 w-4 mr-2" /> New Deal</Button>
      </div>

      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex gap-6 h-full min-w-max">
          {columns.map(col => (
            <div key={col.id} className="w-80 flex flex-col bg-slate-100 rounded-lg p-4 h-full">
              <div className="flex items-center justify-between mb-4 shrink-0">
                <h3 className="font-semibold text-slate-700">{col.title}</h3>
                <Badge variant="secondary" className="bg-slate-200">
                  {companyDeals.filter(d => col.statuses.includes(d.status)).length}
                </Badge>
              </div>
              
              <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                {companyDeals
                  .filter(d => col.statuses.includes(d.status))
                  .map(deal => (
                    <Card key={deal.id} className="cursor-pointer hover:border-emerald-300 transition-colors shadow-sm">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <Badge variant="outline" className="text-xs bg-white">{deal.fundingType}</Badge>
                          <button className="text-slate-400 hover:text-slate-600"><MoreHorizontal className="h-4 w-4" /></button>
                        </div>
                        <h4 className="font-semibold text-slate-900 mb-1">{deal.title}</h4>
                        <p className="text-sm text-slate-600 mb-3">{deal.counterpartyName}</p>
                        
                        <div className="flex items-center justify-between text-xs text-slate-500 mt-4 pt-3 border-t">
                          <span className="font-semibold text-slate-700">
                            ${(deal.targetAmount / 1000000).toFixed(1)}M
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" /> {new Date(deal.expectedCloseDate).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}
                          </span>
                        </div>
                        <div className="mt-2 text-xs font-medium text-emerald-600 bg-emerald-50 inline-block px-2 py-1 rounded">
                          {deal.status}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                
                {companyDeals.filter(d => col.statuses.includes(d.status)).length === 0 && (
                  <div className="h-24 border-2 border-dashed border-slate-300 rounded-lg flex items-center justify-center text-sm text-slate-400">
                    No deals in this stage
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
