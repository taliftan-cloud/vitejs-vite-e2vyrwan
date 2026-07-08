export const INCOTERMS = { EXW: 'EXW', FOB: 'FOB', CIF: 'CIF' };

export function resolveIncoterm({ domesticLogisticsBy, riskTransferPoint, hasIpToProtect }) {
  let incoterm;
  let liabilityClause;

  if (domesticLogisticsBy === 'IMPORTER') {
    incoterm = INCOTERMS.EXW;
    liabilityClause =
      'All risk and shipping costs transfer to the Importer at the factory gates in China (Ex Works).';
  } else if (riskTransferPoint === 'SHIP_LOADING') {
    incoterm = INCOTERMS.FOB;
    liabilityClause =
      "The Supplier bears all local costs and risks within China. Liability transfers to the Importer once goods pass the ship's rail at the Chinese port (Free On Board).";
  } else {
    incoterm = INCOTERMS.CIF;
    liabilityClause =
      'The Supplier pays ocean freight and marine insurance, but risk of loss or damage passes to the Importer at the port of origin in China (Cost, Insurance and Freight).';
  }

  const clauses = [liabilityClause];
  if (hasIpToProtect) {
    clauses.push(
      'IP Protection Clause: An NNN (Non-Disclosure, Non-Use, Non-Circumvention) structure applies, with liquidated damages enforceable in the competent Chinese IP court.'
    );
  }

  return { incoterm, clauses };
}

const RESPONSIBILITY = {
  EXW: { chinaInlandFreight: 'BUYER', oceanOrAirFreight: 'BUYER', marineInsurance: 'BUYER' },
  FOB: { chinaInlandFreight: 'SUPPLIER', oceanOrAirFreight: 'BUYER', marineInsurance: 'BUYER' },
  CIF: { chinaInlandFreight: 'SUPPLIER', oceanOrAirFreight: 'SUPPLIER', marineInsurance: 'SUPPLIER' },
};

export function calculateLandedCost(input) {
  const {
    incoterm, exFactoryPrice, chinaInlandFreight, oceanOrAirFreight, marineInsurance,
    portHandlingFees, customsDuties, complianceTestingCosts, finalDeliveryCost, vatRate,
  } = input;

  const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
  const responsibility = RESPONSIBILITY[incoterm];

  const dutiableBase = exFactoryPrice + chinaInlandFreight + oceanOrAirFreight + marineInsurance;
  const vat = round2((dutiableBase + customsDuties) * vatRate);

  const totalLandedCost = round2(
    exFactoryPrice + chinaInlandFreight + oceanOrAirFreight + marineInsurance +
    portHandlingFees + customsDuties + complianceTestingCosts + finalDeliveryCost + vat
  );

  const buyerOutOfPocket = round2(
    exFactoryPrice +
    (responsibility.chinaInlandFreight === 'BUYER' ? chinaInlandFreight : 0) +
    (responsibility.oceanOrAirFreight === 'BUYER' ? oceanOrAirFreight : 0) +
    (responsibility.marineInsurance === 'BUYER' ? marineInsurance : 0) +
    portHandlingFees + customsDuties + complianceTestingCosts + finalDeliveryCost + vat
  );

  return {
    lineItems: { exFactoryPrice, chinaInlandFreight, oceanOrAirFreight, marineInsurance, portHandlingFees, customsDuties, complianceTestingCosts, finalDeliveryCost, vat },
    responsibility,
    totalLandedCost,
    buyerOutOfPocket,
  };
}