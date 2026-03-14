import React, { useMemo } from 'react';
import { useAppStore } from '@/store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';

export function FundingNavigator() {
  const { currentCompanyId, companies } = useAppStore();
  const company = companies.find(c => c.id === currentCompanyId);

  const recommendations = useMemo(() => {
    if (!company) return [];

    const routes = [];

    // Simple rule engine for demo purposes
    
    // VC Readiness
    if (['Seed', 'Series A', 'Series B'].includes(company.stage) && company.willingnessToDilute !== 'None') {
      let score = 0;
      let missing = [];
      if (company.annualRevenue > 1000000) score += 3; else missing.push('Higher ARR (> $1M)');
      if (company.recurringRevenue) score += 2; else missing.push('Recurring Revenue Model');
      if (company.willingnessToDilute === 'High' || company.willingnessToDilute === 'Medium') score += 2;
      
      routes.push({
        name: 'Venture Capital',
        score,
        rationale: 'High growth potential with willingness to exchange equity for capital.',
        whyNow: 'Current stage and revenue metrics align with typical VC mandates.',
        missing,
        type: 'Equity'
      });
    }

    // Venture Debt / Revenue-Based
    if (company.recurringRevenue && company.annualRevenue > 500000) {
      routes.push({
        name: 'Revenue-Based Financing / Venture Debt',
        score: 8,
        rationale: 'Predictable recurring revenue allows for non-dilutive capital.',
        whyNow: 'Extend runway without taking immediate dilution.',
        missing: company.monthlyRevenue < 50000 ? ['Higher MRR (> $50k)'] : [],
        type: 'Debt'
      });
    }

    // Working Capital / Asset-Backed
    if (company.collateralAssets || company.contractsBacklog) {
      routes.push({
        name: 'Asset-Backed / Working Capital Loan',
        score: 7,
        rationale: 'Tangible assets or contracts can secure traditional debt.',
        whyNow: 'Need capital for CapEx or inventory fulfillment.',
        missing: company.existingDebt > company.annualRevenue * 0.5 ? ['Lower existing debt burden'] : [],
        type: 'Debt'
      });
    }

    // Angel / SAFE
    if (['Idea', 'Pre-Seed', 'Seed'].includes(company.stage)) {
      routes.push({
        name: 'Angel / SAFE / Convertible Note',
        score: 6,
        rationale: 'Early stage requires flexible, fast capital from high-net-worth individuals.',
        whyNow: 'Too early for priced VC rounds or traditional debt.',
        missing: company.willingnessToDilute === 'None' ? ['Willingness to dilute'] : [],
        type: 'Equity'
      });
    }

    // Grants
    if (company.industry === 'Manufacturing' || company.industry === 'DeepTech' || company.industry === 'Healthcare') {
      routes.push({
        name: 'Grants / Subsidies',
        score: 5,
        rationale: 'Industry often qualifies for non-dilutive government or institutional support.',
        whyNow: 'R&D or CapEx intensive phase.',
        missing: ['Dedicated grant writing resource', 'Longer timeline tolerance'],
        type: 'Grant'
      });
    }

    // Sort by score descending
    return routes.sort((a, b) => b.score - a.score);

  }, [company]);

  if (!company) return <div>No company selected</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Funding Navigator</h1>
        <p className="text-slate-500 mt-1">AI-driven financing recommendations based on your profile.</p>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-md p-4 flex items-start gap-3 text-amber-800 text-sm">
        <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold">Disclaimer</p>
          <p>This is a decision support tool and does not constitute regulated financial advice. Always consult with a qualified financial advisor or legal counsel before making financing decisions.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {recommendations.map((rec, index) => (
          <Card key={rec.name} className={index === 0 ? "border-emerald-200 shadow-md" : ""}>
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2">
                    {index === 0 && <Badge variant="success">Top Match</Badge>}
                    <Badge variant="outline">{rec.type}</Badge>
                  </div>
                  <CardTitle className="mt-2 text-xl">{rec.name}</CardTitle>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-slate-700">{rec.score}/10</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider">Fit Score</div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Rationale
                    </h4>
                    <p className="text-sm text-slate-600 mt-1">{rec.rationale}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                      <Info className="h-4 w-4 text-blue-500" /> Why Now
                    </h4>
                    <p className="text-sm text-slate-600 mt-1">{rec.whyNow}</p>
                  </div>
                </div>
                
                <div className="bg-slate-50 rounded-md p-4 border border-slate-100">
                  <h4 className="text-sm font-semibold text-slate-900 mb-2">What is Missing / Gaps</h4>
                  {rec.missing.length > 0 ? (
                    <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
                      {rec.missing.map((m, i) => <li key={i}>{m}</li>)}
                    </ul>
                  ) : (
                    <p className="text-sm text-emerald-600 flex items-center gap-1">
                      <CheckCircle2 className="h-4 w-4" /> Profile strongly aligns with requirements.
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {recommendations.length === 0 && (
          <Card>
            <CardContent className="py-10 text-center">
              <p className="text-slate-500">Please complete your company profile to see recommendations.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
