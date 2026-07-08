import { useState } from 'react';
import { resolveIncoterm } from './incotermsEngine';

export default function IncotermsQuestionnaire() {
  const [domesticLogisticsBy, setLogistics] = useState('SUPPLIER');
  const [riskTransferPoint, setRisk] = useState('SHIP_LOADING');
  const [hasIpToProtect, setIp] = useState(false);
  const [result, setResult] = useState(null);

  function submit() {
    setResult(resolveIncoterm({ domesticLogisticsBy, riskTransferPoint, hasIpToProtect }));
  }

  return (
    <div className="card">
      <h2>The Shield — Incoterms Questionnaire</h2>

      <label>Who handles domestic logistics to the Chinese port?</label>
      <select value={domesticLogisticsBy} onChange={(e) => setLogistics(e.target.value)}>
        <option value="SUPPLIER">The Supplier</option>
        <option value="IMPORTER">Me</option>
      </select>

      <label>If the container is lost at sea, who bears the loss?</label>
      <select value={riskTransferPoint} onChange={(e) => setRisk(e.target.value)}>
        <option value="DESTINATION">The Supplier, until it arrives in my country</option>
        <option value="SHIP_LOADING">Me, the moment it's loaded on the ship</option>
      </select>

      <label>Is this based on your own design or patent?</label>
      <select value={hasIpToProtect} onChange={(e) => setIp(e.target.value === 'true')}>
        <option value="false">No</option>
        <option value="true">Yes</option>
      </select>

      <button className="btn-primary" onClick={submit}>Generate Contract Terms</button>

      {result && (
        <div style={{ marginTop: 20 }}>
          <span className="risk-badge" style={{ background: 'var(--navy-light)' }}>{result.incoterm}</span>
          <ul style={{ fontSize: 14, color: '#475569', marginTop: 12 }}>
            {result.clauses.map((c, i) => <li key={i} style={{ marginBottom: 8 }}>{c}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}