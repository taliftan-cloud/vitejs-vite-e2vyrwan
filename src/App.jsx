import { useState } from 'react';
import IncotermsQuestionnaire from './IncotermsQuestionnaire';
import CostCalculator from './CostCalculator';
import SupplierAuditDemo from './SupplierAuditDemo';

const NAV_ITEMS = [
  { id: 'audit', label: 'Supplier Guard' },
  { id: 'shield', label: 'The Shield' },
  { id: 'cost', label: 'Customs Cleanser' },
];

export default function App() {
  const [tab, setTab] = useState('audit'); // launches directly into Supplier Guard

  return (
    <div className="app-shell">
      <nav className="sidebar">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${tab === item.id ? 'active' : ''}`}
            onClick={() => setTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <main className="content">
        {tab === 'audit' && <SupplierAuditDemo />}
        {tab === 'shield' && <IncotermsQuestionnaire />}
        {tab === 'cost' && <CostCalculator />}

        <p className="inline-disclaimer">
          All data, contract templates, and tariff calculations are AI-generated and provided for
          educational/automation purposes only. Formal legal status requires review and signature by
          a licensed attorney via the platform's partner network.
        </p>
      </main>
    </div>
  );
}