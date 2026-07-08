import { useState } from 'react';
import { calculateLandedCost } from './incotermsEngine';

const FIELD_LABELS = {
  exFactoryPrice: 'Ex-Factory Price',
  chinaInlandFreight: 'China Inland Freight',
  oceanOrAirFreight: 'Ocean/Air Freight',
  marineInsurance: 'Marine Insurance',
  portHandlingFees: 'Port Handling Fees',
  customsDuties: 'Customs Duties',
  complianceTestingCosts: 'Compliance/Lab Testing',
  finalDeliveryCost: 'Final Delivery Cost',
};

export default function CostCalculator() {
  const [incoterm, setIncoterm] = useState('FOB');
  const [values, setValues] = useState({
    exFactoryPrice: 1000, chinaInlandFreight: 50, oceanOrAirFreight: 200,
    marineInsurance: 30, portHandlingFees: 40, customsDuties: 100,
    complianceTestingCosts: 60, finalDeliveryCost: 80,
  });
  const [vatRate, setVatRate] = useState(0.17);
  const [result, setResult] = useState(null);

  function update(field, val) {
    setValues((v) => ({ ...v, [field]: Number(val) || 0 }));
  }

  function calculate() {
    setResult(calculateLandedCost({ incoterm, vatRate, ...values }));
  }

  return (
    <div className="card">
      <h2>Customs Cleanser — Total Landed Cost</h2>

      <label>Incoterm</label>
      <select value={incoterm} onChange={(e) => setIncoterm(e.target.value)}>
        <option value="EXW">EXW</option>
        <option value="FOB">FOB</option>
        <option value="CIF">CIF</option>
      </select>

      {Object.entries(FIELD_LABELS).map(([field, label]) => (
        <div key={field}>
          <label>{label} (USD)</label>
          <input type="number" value={values[field]} onChange={(e) => update(field, e.target.value)} />
        </div>
      ))}

      <label>VAT Rate (decimal, e.g. 0.17)</label>
      <input type="number" step="0.01" value={vatRate} onChange={(e) => setVatRate(Number(e.target.value))} />

      <button className="btn-primary" onClick={calculate}>Calculate Landed Cost</button>

      {result && (
        <div style={{ marginTop: 20 }}>
          {Object.entries(result.lineItems).map(([key, val]) => (
            <div className="cost-row" key={key}>
              <span>{key === 'vat' ? 'VAT' : FIELD_LABELS[key] || key}</span>
              <span>${val.toFixed(2)}</span>
            </div>
          ))}
          <div className="cost-row total">
            <span>Total Landed Cost</span>
            <span>${result.totalLandedCost.toFixed(2)}</span>
          </div>
          <div className="cost-row" style={{ color: '#64748B' }}>
            <span>Your out-of-pocket ({incoterm})</span>
            <span>${result.buyerOutOfPocket.toFixed(2)}</span>
          </div>
        </div>
      )}
    </div>
  );
}