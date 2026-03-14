/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { CompanyProfile } from './pages/CompanyProfile';
import { FundingNavigator } from './pages/FundingNavigator';
import { ReadinessEngine } from './pages/ReadinessEngine';
import { DataRoom } from './pages/DataRoom';
import { DealPipeline } from './pages/DealPipeline';
import { KPIObligations } from './pages/KPIObligations';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/profile" element={<CompanyProfile />} />
          <Route path="/navigator" element={<FundingNavigator />} />
          <Route path="/readiness" element={<ReadinessEngine />} />
          <Route path="/dataroom" element={<DataRoom />} />
          <Route path="/deals" element={<DealPipeline />} />
          <Route path="/kpis" element={<KPIObligations />} />
        </Routes>
      </Layout>
    </Router>
  );
}
