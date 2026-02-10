// Core financial math functions

export const fmt = (n: number): string =>
  '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const fmtNum = (n: number): string =>
  n.toLocaleString('en-US', { maximumFractionDigits: 2 });

export const pct = (n: number): string => n.toFixed(2) + '%';

/** Monthly payment: M = P[r(1+r)^n]/[(1+r)^n-1] */
export function monthlyPayment(principal: number, annualRate: number, years: number): number {
  if (annualRate === 0) return principal / (years * 12);
  const r = annualRate / 100 / 12;
  const n = years * 12;
  return principal * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

/** Full amortization schedule */
export function amortizationSchedule(principal: number, annualRate: number, years: number) {
  const payment = monthlyPayment(principal, annualRate, years);
  const r = annualRate / 100 / 12;
  let balance = principal;
  const schedule: { month: number; payment: number; principal: number; interest: number; balance: number }[] = [];
  for (let i = 1; i <= years * 12; i++) {
    const interest = balance * r;
    const princ = payment - interest;
    balance = Math.max(0, balance - princ);
    schedule.push({ month: i, payment, principal: princ, interest, balance });
  }
  return schedule;
}

/** Compound interest: A = P(1 + r/n)^(nt) */
export function compoundInterest(principal: number, annualRate: number, compPerYear: number, years: number): number {
  return principal * Math.pow(1 + annualRate / 100 / compPerYear, compPerYear * years);
}

/** Future value with regular contributions */
export function futureValue(principal: number, monthlyContrib: number, annualRate: number, years: number): number {
  const r = annualRate / 100 / 12;
  const n = years * 12;
  if (r === 0) return principal + monthlyContrib * n;
  const fvPrincipal = principal * Math.pow(1 + r, n);
  const fvContrib = monthlyContrib * ((Math.pow(1 + r, n) - 1) / r);
  return fvPrincipal + fvContrib;
}

/** 2026 Federal tax brackets (single) */
const BRACKETS_SINGLE: [number, number][] = [
  [11600, 0.10],
  [47150, 0.12],
  [100525, 0.22],
  [191950, 0.24],
  [243725, 0.32],
  [609350, 0.35],
  [Infinity, 0.37],
];

const BRACKETS_MARRIED: [number, number][] = [
  [23200, 0.10],
  [94300, 0.12],
  [201050, 0.22],
  [383900, 0.24],
  [487450, 0.32],
  [731200, 0.35],
  [Infinity, 0.37],
];

export function federalTax(income: number, status: 'single' | 'married' = 'single'): { tax: number; effective: number; marginal: number; brackets: { rate: number; taxable: number; tax: number }[] } {
  const brackets = status === 'married' ? BRACKETS_MARRIED : BRACKETS_SINGLE;
  let remaining = income;
  let tax = 0;
  let prev = 0;
  let marginal = 0;
  const detail: { rate: number; taxable: number; tax: number }[] = [];
  for (const [limit, rate] of brackets) {
    const taxable = Math.min(remaining, limit - prev);
    if (taxable <= 0) break;
    const t = taxable * rate;
    tax += t;
    detail.push({ rate, taxable, tax: t });
    remaining -= taxable;
    marginal = rate;
    prev = limit;
  }
  return { tax, effective: income > 0 ? (tax / income) * 100 : 0, marginal: marginal * 100, brackets: detail };
}

/** State tax rates (simplified) */
export const STATE_TAX: Record<string, number> = {
  AL: 5, AK: 0, AZ: 2.5, AR: 4.4, CA: 9.3, CO: 4.4, CT: 5, DE: 5.5,
  FL: 0, GA: 5.49, HI: 8.25, ID: 5.8, IL: 4.95, IN: 3.05, IA: 5.7,
  KS: 5.7, KY: 4.5, LA: 4.25, ME: 7.15, MD: 5.75, MA: 5, MI: 4.25,
  MN: 7.85, MS: 5, MO: 4.95, MT: 6.75, NE: 6.64, NV: 0, NH: 0,
  NJ: 6.37, NM: 5.9, NY: 6.85, NC: 4.5, ND: 2.5, OH: 3.5, OK: 4.75,
  OR: 9.9, PA: 3.07, RI: 5.99, SC: 6.4, SD: 0, TN: 0, TX: 0,
  UT: 4.65, VT: 6.6, VA: 5.75, WA: 0, WV: 5.12, WI: 6.27, WY: 0, DC: 8.95,
};

/** Sales tax rates */
export const SALES_TAX: Record<string, number> = {
  AL: 4, AK: 0, AZ: 5.6, AR: 6.5, CA: 7.25, CO: 2.9, CT: 6.35, DE: 0,
  FL: 6, GA: 4, HI: 4, ID: 6, IL: 6.25, IN: 7, IA: 6, KS: 6.5,
  KY: 6, LA: 4.45, ME: 5.5, MD: 6, MA: 6.25, MI: 6, MN: 6.875, MS: 7,
  MO: 4.225, MT: 0, NE: 5.5, NV: 6.85, NH: 0, NJ: 6.625, NM: 4.875,
  NY: 4, NC: 4.75, ND: 5, OH: 5.75, OK: 4.5, OR: 0, PA: 6, RI: 7,
  SC: 6, SD: 4.5, TN: 7, TX: 6.25, UT: 6.1, VT: 6, VA: 5.3, WA: 6.5,
  WV: 6, WI: 5, WY: 4, DC: 6,
};

/** Currency rates to USD */
export const CURRENCY_RATES: Record<string, number> = {
  USD: 1, EUR: 0.92, GBP: 0.79, JPY: 149.5, CAD: 1.36, AUD: 1.53,
  CHF: 0.88, CNY: 7.24, INR: 83.1, MXN: 17.15, BRL: 4.97, KRW: 1320,
  SGD: 1.34, HKD: 7.82, SEK: 10.45, NOK: 10.55, NZD: 1.62, ZAR: 18.6,
  THB: 35.2, PHP: 55.8,
};

/** Cost of living index (NYC = 100) */
export const COL_INDEX: Record<string, number> = {
  'New York': 100, 'San Francisco': 95, 'Los Angeles': 82, 'Boston': 80,
  'Washington DC': 78, 'Seattle': 76, 'Miami': 72, 'Chicago': 68,
  'Denver': 67, 'Portland': 66, 'San Diego': 74, 'Austin': 62,
  'Nashville': 60, 'Atlanta': 58, 'Minneapolis': 62, 'Philadelphia': 65,
  'Dallas': 56, 'Houston': 55, 'Phoenix': 54, 'Charlotte': 52,
  'Tampa': 53, 'Las Vegas': 54, 'Columbus': 50, 'Indianapolis': 48,
  'Kansas City': 47, 'Memphis': 45, 'St. Louis': 46, 'Oklahoma City': 44,
  'Detroit': 46, 'Pittsburgh': 49,
};
