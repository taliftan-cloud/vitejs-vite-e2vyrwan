import { useState } from 'react';

const RISK_COLORS = { GREEN: 'var(--green)', YELLOW: 'var(--amber)', RED: 'var(--red)' };
const RISK_LABELS = { GREEN: 'Low Risk', YELLOW: 'Medium Risk', RED: 'High Risk' };

export default function SupplierAuditDemo() {
  const [name, setName] = useState('');
  const [result, setResult] = useState(null);

  function runAudit() {
    // Mocked result — the real backend queries Tianyancha/Qichacha here.
    const risks = ['GREEN', 'YELLOW', 'RED'];
    const risk = risks[name.length % risks.length];
    setResult({
      risk,
      summary:
        risk === 'GREEN'
          ? 'Active operational status, valid export license, no litigation in the past 24 months.'
          : risk === 'YELLOW'
          ? 'Factory address does not match the registered business license address.'
          : 'Active bankruptcy proceedings on record.',
    });
  }

  return (
    <div className="card">
      <h2>Supplier Guard</h2>
      <label>Alibaba supplier URL or company name</label>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Shenzhen Example Electronics Co." />
      <button className="btn-primary" onClick={runAudit} disabled={!name}>Run Audit</button>

      {result && (
        <div style={{ marginTop: 20 }}>
          <span className="risk-badge" style={{ background: RISK_COLORS[result.risk] }}>
            {RISK_LABELS[result.risk]}
          </span>
          <p style={{ marginTop: 12, fontSize: 14, color: '#475569' }}>{result.summary}</p>
        </div>
      )}
    </div>
  );
}