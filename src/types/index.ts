export type Role = 'Admin' | 'Company Owner' | 'Advisor' | 'Viewer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  companyId?: string;
}

export interface CompanyProfile {
  id: string;
  name: string;
  country: string;
  industry: string;
  stage: 'Idea' | 'Pre-Seed' | 'Seed' | 'Series A' | 'Series B' | 'Series C+' | 'Growth' | 'Mature';
  businessModel: 'B2B SaaS' | 'B2C' | 'Marketplace' | 'E-commerce' | 'Manufacturing' | 'Services' | 'Other';
  annualRevenue: number;
  monthlyRevenue: number;
  employees: number;
  fundraisingGoal: string;
  amountNeeded: number;
  useOfProceeds: string;
  existingDebt: number;
  willingnessToDilute: 'High' | 'Medium' | 'Low' | 'None';
  recurringRevenue: boolean;
  collateralAssets: boolean;
  contractsBacklog: boolean;
}

export interface ReadinessItem {
  id: string;
  companyId: string;
  category: 'Corporate Docs' | 'Financial Statements' | 'Management Reporting' | 'Forecasting / Financial Model' | 'Customer Metrics' | 'Contracts / Pipeline' | 'Legal / Compliance Basics' | 'Fundraising Narrative';
  title: string;
  status: 'Not Started' | 'In Progress' | 'Needs Review' | 'Complete';
  owner: string;
  dueDate: string;
  notes: string;
  linkedFiles: string[]; // File IDs
}

export interface DataRoomFile {
  id: string;
  companyId: string;
  folder: 'Corporate' | 'Financials' | 'Forecasts' | 'Legal' | 'Commercial' | 'Ownership' | 'Debt / Obligations' | 'Investor Materials';
  name: string;
  size: string;
  uploadedAt: string;
  uploadedBy: string;
}

export interface Deal {
  id: string;
  companyId: string;
  title: string;
  fundingType: 'Equity' | 'Debt' | 'Grant' | 'Convertible' | 'Revenue-Based';
  targetAmount: number;
  stage: 'Early' | 'Mid' | 'Late';
  status: 'Draft' | 'Preparing' | 'Submitted' | 'In Review' | 'Term Sheet' | 'DD' | 'Approved' | 'Funded' | 'Rejected' | 'Paused';
  counterpartyName: string;
  expectedCloseDate: string;
  notes: string;
  linkedDocs: string[]; // File IDs
}

export interface KPI {
  id: string;
  companyId: string;
  name: string;
  type: 'Financial' | 'Operational' | 'Sales' | 'Other';
  target: string;
  actual: string;
  frequency: 'Monthly' | 'Quarterly' | 'Annually';
  threshold: string;
  owner: string;
}

export interface Obligation {
  id: string;
  companyId: string;
  type: 'Reporting' | 'Financial Covenant' | 'Board Meeting' | 'Other';
  dueDate: string;
  recurrence: 'One-time' | 'Monthly' | 'Quarterly' | 'Annually';
  linkedDealId?: string;
  status: 'Pending' | 'Completed' | 'Overdue';
  notes: string;
}
