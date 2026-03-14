import { create } from 'zustand';
import { CompanyProfile, DataRoomFile, Deal, KPI, Obligation, ReadinessItem, User } from '@/types';

// --- Seed Data ---
export const seedUsers: User[] = [
  { id: 'u1', name: 'Alice Admin', email: 'admin@corpfinance.os', role: 'Admin' },
  { id: 'u2', name: 'Bob Founder', email: 'bob@b2bsaas.com', role: 'Company Owner', companyId: 'c1' },
  { id: 'u3', name: 'Charlie Maker', email: 'charlie@mfg.com', role: 'Company Owner', companyId: 'c2' },
  { id: 'u4', name: 'Diana Seller', email: 'diana@dtc.com', role: 'Company Owner', companyId: 'c3' },
  { id: 'u5', name: 'Eve Advisor', email: 'eve@advisory.com', role: 'Advisor' },
];

export const seedCompanies: CompanyProfile[] = [
  {
    id: 'c1',
    name: 'CloudSync Inc.',
    country: 'USA',
    industry: 'Software',
    stage: 'Series A',
    businessModel: 'B2B SaaS',
    annualRevenue: 2500000,
    monthlyRevenue: 220000,
    employees: 35,
    fundraisingGoal: 'Expand to EU market and double engineering team',
    amountNeeded: 5000000,
    useOfProceeds: '50% S&M, 40% R&D, 10% G&A',
    existingDebt: 0,
    willingnessToDilute: 'Medium',
    recurringRevenue: true,
    collateralAssets: false,
    contractsBacklog: true,
  },
  {
    id: 'c2',
    name: 'Precision Parts Ltd.',
    country: 'UK',
    industry: 'Manufacturing',
    stage: 'Mature',
    businessModel: 'Manufacturing',
    annualRevenue: 12000000,
    monthlyRevenue: 1000000,
    employees: 120,
    fundraisingGoal: 'Purchase new CNC machinery and expand warehouse',
    amountNeeded: 2000000,
    useOfProceeds: '80% CapEx, 20% Working Capital',
    existingDebt: 500000,
    willingnessToDilute: 'Low',
    recurringRevenue: false,
    collateralAssets: true,
    contractsBacklog: true,
  },
  {
    id: 'c3',
    name: 'EcoWear',
    country: 'Canada',
    industry: 'Retail',
    stage: 'Seed',
    businessModel: 'E-commerce',
    annualRevenue: 800000,
    monthlyRevenue: 75000,
    employees: 8,
    fundraisingGoal: 'Inventory expansion for holiday season',
    amountNeeded: 500000,
    useOfProceeds: '70% Inventory, 30% Marketing',
    existingDebt: 50000,
    willingnessToDilute: 'High',
    recurringRevenue: false,
    collateralAssets: true,
    contractsBacklog: false,
  },
];

export const seedReadiness: ReadinessItem[] = [
  // c1
  { id: 'r1', companyId: 'c1', category: 'Corporate Docs', title: 'Cap Table Updated', status: 'Complete', owner: 'Bob Founder', dueDate: '2026-04-01', notes: 'Verified by legal', linkedFiles: [] },
  { id: 'r2', companyId: 'c1', category: 'Financial Statements', title: 'Audited Financials 2025', status: 'In Progress', owner: 'CFO', dueDate: '2026-05-15', notes: 'Waiting on auditors', linkedFiles: [] },
  { id: 'r3', companyId: 'c1', category: 'Forecasting / Financial Model', title: '3-Year Projections', status: 'Needs Review', owner: 'Bob Founder', dueDate: '2026-04-10', notes: 'Need to adjust churn assumptions', linkedFiles: [] },
  { id: 'r4', companyId: 'c1', category: 'Fundraising Narrative', title: 'Pitch Deck V1', status: 'Not Started', owner: 'Bob Founder', dueDate: '2026-04-20', notes: '', linkedFiles: [] },
  // c2
  { id: 'r5', companyId: 'c2', category: 'Corporate Docs', title: 'Articles of Incorporation', status: 'Complete', owner: 'Charlie Maker', dueDate: '2026-01-01', notes: '', linkedFiles: [] },
  { id: 'r6', companyId: 'c2', category: 'Financial Statements', title: 'Q1 Management Accounts', status: 'In Progress', owner: 'Finance Team', dueDate: '2026-04-15', notes: '', linkedFiles: [] },
];

export const seedDataRoom: DataRoomFile[] = [
  { id: 'f1', companyId: 'c1', folder: 'Corporate', name: 'Cap_Table_Q1_2026.xlsx', size: '1.2 MB', uploadedAt: '2026-03-10', uploadedBy: 'Bob Founder' },
  { id: 'f2', companyId: 'c1', folder: 'Financials', name: 'P&L_2025_Draft.pdf', size: '0.8 MB', uploadedAt: '2026-03-12', uploadedBy: 'CFO' },
  { id: 'f3', companyId: 'c2', folder: 'Corporate', name: 'Articles_of_Inc.pdf', size: '2.1 MB', uploadedAt: '2025-11-05', uploadedBy: 'Charlie Maker' },
];

export const seedDeals: Deal[] = [
  { id: 'd1', companyId: 'c1', title: 'Series A Lead', fundingType: 'Equity', targetAmount: 4000000, stage: 'Mid', status: 'Term Sheet', counterpartyName: 'Sequoia Capital', expectedCloseDate: '2026-06-30', notes: 'Negotiating board seat', linkedDocs: [] },
  { id: 'd2', companyId: 'c1', title: 'Venture Debt', fundingType: 'Debt', targetAmount: 1000000, stage: 'Early', status: 'In Review', counterpartyName: 'Silicon Valley Bank', expectedCloseDate: '2026-07-15', notes: 'Backup option', linkedDocs: [] },
  { id: 'd3', companyId: 'c2', title: 'Equipment Financing', fundingType: 'Debt', targetAmount: 2000000, stage: 'Late', status: 'Approved', counterpartyName: 'Barclays', expectedCloseDate: '2026-04-01', notes: 'Rates locked in', linkedDocs: [] },
];

export const seedKPIs: KPI[] = [
  { id: 'k1', companyId: 'c1', name: 'ARR', type: 'Financial', target: '$3.5M', actual: '$2.64M', frequency: 'Monthly', threshold: '>$3M', owner: 'Bob Founder' },
  { id: 'k2', companyId: 'c1', name: 'NDR', type: 'Financial', target: '120%', actual: '115%', frequency: 'Quarterly', threshold: '>110%', owner: 'CSM' },
  { id: 'k3', companyId: 'c2', name: 'Gross Margin', type: 'Financial', target: '45%', actual: '42%', frequency: 'Monthly', threshold: '>40%', owner: 'Charlie Maker' },
];

export const seedObligations: Obligation[] = [
  { id: 'o1', companyId: 'c1', type: 'Reporting', dueDate: '2026-04-15', recurrence: 'Quarterly', status: 'Pending', notes: 'Q1 Investor Update' },
  { id: 'o2', companyId: 'c2', type: 'Financial Covenant', dueDate: '2026-03-31', recurrence: 'Quarterly', linkedDealId: 'd3', status: 'Pending', notes: 'Maintain Debt Service Coverage Ratio > 1.25' },
];


// --- Store ---

interface AppState {
  currentUser: User | null;
  currentCompanyId: string | null;
  users: User[];
  companies: CompanyProfile[];
  readinessItems: ReadinessItem[];
  dataRoomFiles: DataRoomFile[];
  deals: Deal[];
  kpis: KPI[];
  obligations: Obligation[];

  // Actions
  setCurrentUser: (userId: string) => void;
  setCurrentCompany: (companyId: string) => void;
  updateCompany: (company: CompanyProfile) => void;
  updateReadinessItem: (item: ReadinessItem) => void;
  addReadinessItem: (item: ReadinessItem) => void;
  addDeal: (deal: Deal) => void;
  updateDeal: (deal: Deal) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentUser: seedUsers[1], // Default to Bob Founder
  currentCompanyId: 'c1',
  users: seedUsers,
  companies: seedCompanies,
  readinessItems: seedReadiness,
  dataRoomFiles: seedDataRoom,
  deals: seedDeals,
  kpis: seedKPIs,
  obligations: seedObligations,

  setCurrentUser: (userId) => set((state) => {
    const user = state.users.find(u => u.id === userId) || null;
    return { 
      currentUser: user,
      currentCompanyId: user?.companyId || state.currentCompanyId // Switch company if user belongs to one
    };
  }),
  setCurrentCompany: (companyId) => set({ currentCompanyId: companyId }),
  
  updateCompany: (company) => set((state) => ({
    companies: state.companies.map(c => c.id === company.id ? company : c)
  })),

  updateReadinessItem: (item) => set((state) => ({
    readinessItems: state.readinessItems.map(r => r.id === item.id ? item : r)
  })),
  
  addReadinessItem: (item) => set((state) => ({
    readinessItems: [...state.readinessItems, item]
  })),

  addDeal: (deal) => set((state) => ({
    deals: [...state.deals, deal]
  })),

  updateDeal: (deal) => set((state) => ({
    deals: state.deals.map(d => d.id === deal.id ? deal : d)
  })),
}));
