import React, { useState } from 'react';
import { useAppStore } from '@/store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { CheckCircle2, Clock, AlertCircle, Plus } from 'lucide-react';

const CATEGORIES = [
  'Corporate Docs', 'Financial Statements', 'Management Reporting', 
  'Forecasting / Financial Model', 'Customer Metrics', 'Contracts / Pipeline', 
  'Legal / Compliance Basics', 'Fundraising Narrative'
];

export function ReadinessEngine() {
  const { currentCompanyId, readinessItems, updateReadinessItem, addReadinessItem } = useAppStore();
  const [filter, setFilter] = useState<string>('All');

  const items = readinessItems.filter(r => r.companyId === currentCompanyId);
  const filteredItems = filter === 'All' ? items : items.filter(i => i.category === filter);

  const completed = items.filter(i => i.status === 'Complete').length;
  const score = items.length > 0 ? Math.round((completed / items.length) * 100) : 0;

  const handleStatusChange = (id: string, newStatus: any) => {
    const item = items.find(i => i.id === id);
    if (item) {
      updateReadinessItem({ ...item, status: newStatus });
    }
  };

  const handleAddDemoItem = () => {
    addReadinessItem({
      id: `r${Date.now()}`,
      companyId: currentCompanyId!,
      category: 'Corporate Docs',
      title: 'New Checklist Item',
      status: 'Not Started',
      owner: 'Unassigned',
      dueDate: new Date().toISOString().split('T')[0],
      notes: '',
      linkedFiles: []
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Readiness Engine</h1>
          <p className="text-slate-500 mt-1">Track and manage your financing readiness checklist.</p>
        </div>
        <Button onClick={handleAddDemoItem}><Plus className="h-4 w-4 mr-2" /> Add Item</Button>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-lg">Overall Readiness Score</h3>
            <span className="text-2xl font-bold text-emerald-600">{score}%</span>
          </div>
          <Progress value={score} className="h-3" />
          <div className="flex justify-between text-sm text-slate-500 mt-2">
            <span>{completed} of {items.length} items completed</span>
            <span>Blockers: {items.filter(i => i.status === 'Needs Review').length}</span>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-2 overflow-x-auto pb-2">
        <Badge 
          variant={filter === 'All' ? 'default' : 'secondary'} 
          className="cursor-pointer whitespace-nowrap"
          onClick={() => setFilter('All')}
        >
          All Categories
        </Badge>
        {CATEGORIES.map(cat => (
          <Badge 
            key={cat}
            variant={filter === cat ? 'default' : 'secondary'} 
            className="cursor-pointer whitespace-nowrap"
            onClick={() => setFilter(cat)}
          >
            {cat}
          </Badge>
        ))}
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Task</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Due Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredItems.length > 0 ? filteredItems.map(item => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">
                  {item.title}
                  {item.notes && <p className="text-xs text-slate-500 font-normal mt-1">{item.notes}</p>}
                </TableCell>
                <TableCell><Badge variant="outline">{item.category}</Badge></TableCell>
                <TableCell>
                  <select 
                    className="text-sm border-slate-200 rounded-md py-1 pl-2 pr-8 focus:ring-emerald-500 focus:border-emerald-500"
                    value={item.status}
                    onChange={(e) => handleStatusChange(item.id, e.target.value)}
                  >
                    <option value="Not Started">Not Started</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Needs Review">Needs Review</option>
                    <option value="Complete">Complete</option>
                  </select>
                </TableCell>
                <TableCell>{item.owner}</TableCell>
                <TableCell>{item.dueDate}</TableCell>
              </TableRow>
            )) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-slate-500">
                  No items found for this category.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
