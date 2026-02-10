import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { federalTax, SALES_TAX, CURRENCY_RATES, fmt, pct } from '../../utils/finance';

function Input({ label, value, onChange, prefix, suffix }: { label: string; value: number | string; onChange: (v: string) => void; prefix?: string; suffix?: string }) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <div className="relative">
        {prefix && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">{prefix}</span>}
        <input type="number" value={value} onChange={e => onChange(e.target.value)}
          className="input-field" style={{ paddingLeft: prefix ? '1.75rem' : undefined, paddingRight: suffix ? '2.5rem' : undefined }} />
        {suffix && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">{suffix}</span>}
      </div>
    </div>
  );
}

function Sel({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <select value={value} onChange={e => onChange(e.target.value)} className="input-field">
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

function Result({ label, value, big }: { label: string; value: string; big?: boolean }) {
  return (
    <div className="mb-3">
      <div className="text-sm text-gray-600">{label}</div>
      <div className={big ? 'result-highlight' : 'text-xl font-bold text-green-800'}>{value}</div>
    </div>
  );
}

export function IncomeTaxCalc() {
  const [income, setIncome] = useState(85000);
  const [status, setStatus] = useState('single');
  const [deductions, setDeductions] = useState(15000);

  const taxable = Math.max(0, income - deductions);
  const fed = federalTax(taxable, status as 'single' | 'married');
  const chartData = fed.brackets.map((b) => ({ bracket: `${pct(b.rate)}`, tax: Math.round(b.tax) }));

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <Input label="Gross Income" value={income} onChange={v => setIncome(+v)} prefix="$" />
          <Sel label="Filing Status" value={status} onChange={setStatus} options={[
            { value: 'single', label: 'Single' },
            { value: 'married', label: 'Married Filing Jointly' },
          ]} />
          <Input label="Deductions" value={deductions} onChange={v => setDeductions(+v)} prefix="$" />
        </div>
        <div className="result-box">
          <Result label="Federal Tax Owed" value={fmt(fed.tax)} big />
          <Result label="Taxable Income" value={fmt(taxable)} />
          <Result label="Effective Tax Rate" value={pct(fed.effective)} />
          <Result label="Marginal Tax Rate" value={pct(fed.marginal)} />
        </div>
      </div>
      <div className="mt-8">
        <h3 className="text-lg font-bold text-green-900 mb-4">Tax by Bracket</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={chartData}>
            <XAxis dataKey="bracket" />
            <YAxis tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
            <Tooltip formatter={(v: number | undefined) => v !== undefined ? fmt(v) : ""} />
            <Bar dataKey="tax" fill="#166534" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function CapitalGainsCalc() {
  const [purchase, setPurchase] = useState(10000);
  const [sale, setSale] = useState(15000);
  const [held, setHeld] = useState(18);
  const [income, setIncome] = useState(75000);

  const gain = Math.max(0, sale - purchase);
  const isLongTerm = held >= 12;
  const taxRate = isLongTerm ? (income < 44625 ? 0 : income < 492300 ? 15 : 20) : (income < 11600 ? 10 : income < 47150 ? 12 : income < 100525 ? 22 : 24);
  const tax = gain * taxRate / 100;
  const netGain = gain - tax;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Input label="Purchase Price" value={purchase} onChange={v => setPurchase(+v)} prefix="$" />
        <Input label="Sale Price" value={sale} onChange={v => setSale(+v)} prefix="$" />
        <Input label="Months Held" value={held} onChange={v => setHeld(+v)} />
        <Input label="Annual Income" value={income} onChange={v => setIncome(+v)} prefix="$" />
      </div>
      <div className="result-box">
        <Result label="Capital Gain" value={fmt(gain)} big />
        <Result label="Tax Owed" value={fmt(tax)} />
        <Result label="Net Gain After Tax" value={fmt(netGain)} />
        <Result label="Type" value={isLongTerm ? 'Long-Term' : 'Short-Term'} />
        <Result label="Tax Rate" value={pct(taxRate)} />
      </div>
    </div>
  );
}

export function SelfEmploymentCalc() {
  const [income, setIncome] = useState(80000);
  const [expenses, setExpenses] = useState(15000);

  const net = Math.max(0, income - expenses);
  const seTax = net * 0.9235 * 0.153;
  const deduction = seTax / 2;
  const taxable = net - deduction - 15000;
  const fed = federalTax(Math.max(0, taxable), 'single');
  const totalTax = seTax + fed.tax;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Input label="Gross Self-Employment Income" value={income} onChange={v => setIncome(+v)} prefix="$" />
        <Input label="Business Expenses" value={expenses} onChange={v => setExpenses(+v)} prefix="$" />
      </div>
      <div className="result-box">
        <Result label="Total Tax" value={fmt(totalTax)} big />
        <Result label="Net Profit" value={fmt(net)} />
        <Result label="Self-Employment Tax" value={fmt(seTax)} />
        <Result label="Federal Income Tax" value={fmt(fed.tax)} />
        <Result label="SE Tax Deduction" value={fmt(deduction)} />
        <Result label="Effective Tax Rate" value={pct(totalTax / net * 100)} />
      </div>
    </div>
  );
}

export function SalesTaxCalc() {
  const [amount, setAmount] = useState(500);
  const [state, setState] = useState('CA');

  const rate = SALES_TAX[state] || 0;
  const tax = amount * rate / 100;
  const total = amount + tax;

  const stateOpts = Object.keys(SALES_TAX).map(s => ({ value: s, label: s }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Input label="Purchase Amount" value={amount} onChange={v => setAmount(+v)} prefix="$" />
        <Sel label="State" value={state} onChange={setState} options={stateOpts} />
      </div>
      <div className="result-box">
        <Result label="Total with Tax" value={fmt(total)} big />
        <Result label="Sales Tax" value={fmt(tax)} />
        <Result label="Tax Rate" value={pct(rate)} />
      </div>
    </div>
  );
}

export function TaxBracketCalc() {
  const [income, setIncome] = useState(75000);
  const [status, setStatus] = useState('single');

  const fed = federalTax(income, status as 'single' | 'married');

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <Input label="Taxable Income" value={income} onChange={v => setIncome(+v)} prefix="$" />
          <Sel label="Filing Status" value={status} onChange={setStatus} options={[
            { value: 'single', label: 'Single' },
            { value: 'married', label: 'Married Filing Jointly' },
          ]} />
        </div>
        <div className="result-box">
          <Result label="Marginal Tax Rate" value={pct(fed.marginal)} big />
          <Result label="Effective Tax Rate" value={pct(fed.effective)} />
          <Result label="Total Tax" value={fmt(fed.tax)} />
          <Result label="After-Tax Income" value={fmt(income - fed.tax)} />
        </div>
      </div>
      <div className="mt-8">
        <h3 className="text-lg font-bold text-green-900 mb-4">Tax Bracket Breakdown</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-green-50">
              <th className="p-2 text-left">Rate</th>
              <th className="p-2 text-right">Income in Bracket</th>
              <th className="p-2 text-right">Tax</th>
            </tr>
          </thead>
          <tbody>
            {fed.brackets.map((b, idx) => (
              <tr key={idx} className="border-b">
                <td className="p-2 font-semibold">{pct(b.rate)}</td>
                <td className="p-2 text-right">{fmt(b.taxable)}</td>
                <td className="p-2 text-right">{fmt(b.tax)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ProfitMarginCalc() {
  const [revenue, setRevenue] = useState(500000);
  const [cogs, setCogs] = useState(200000);
  const [operating, setOperating] = useState(150000);
  const [interest, setInterest] = useState(10000);
  const [tax, setTax] = useState(30000);

  const grossProfit = revenue - cogs;
  const operatingProfit = grossProfit - operating;
  const netProfit = operatingProfit - interest - tax;
  const grossMargin = revenue > 0 ? (grossProfit / revenue) * 100 : 0;
  const operatingMargin = revenue > 0 ? (operatingProfit / revenue) * 100 : 0;
  const netMargin = revenue > 0 ? (netProfit / revenue) * 100 : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Input label="Total Revenue" value={revenue} onChange={v => setRevenue(+v)} prefix="$" />
        <Input label="Cost of Goods Sold" value={cogs} onChange={v => setCogs(+v)} prefix="$" />
        <Input label="Operating Expenses" value={operating} onChange={v => setOperating(+v)} prefix="$" />
        <Input label="Interest Expense" value={interest} onChange={v => setInterest(+v)} prefix="$" />
        <Input label="Tax Expense" value={tax} onChange={v => setTax(+v)} prefix="$" />
      </div>
      <div className="result-box">
        <Result label="Net Profit Margin" value={pct(netMargin)} big />
        <Result label="Gross Profit Margin" value={pct(grossMargin)} />
        <Result label="Operating Profit Margin" value={pct(operatingMargin)} />
        <Result label="Gross Profit" value={fmt(grossProfit)} />
        <Result label="Operating Profit" value={fmt(operatingProfit)} />
        <Result label="Net Profit" value={fmt(netProfit)} />
      </div>
    </div>
  );
}

export function BreakEvenCalc() {
  const [fixedCosts, setFixedCosts] = useState(50000);
  const [pricePerUnit, setPricePerUnit] = useState(50);
  const [variableCostPerUnit, setVariableCostPerUnit] = useState(20);

  const contributionMargin = pricePerUnit - variableCostPerUnit;
  const breakEvenUnits = contributionMargin > 0 ? Math.ceil(fixedCosts / contributionMargin) : 0;
  const breakEvenRevenue = breakEvenUnits * pricePerUnit;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Input label="Fixed Costs" value={fixedCosts} onChange={v => setFixedCosts(+v)} prefix="$" />
        <Input label="Price Per Unit" value={pricePerUnit} onChange={v => setPricePerUnit(+v)} prefix="$" />
        <Input label="Variable Cost Per Unit" value={variableCostPerUnit} onChange={v => setVariableCostPerUnit(+v)} prefix="$" />
      </div>
      <div className="result-box">
        <Result label="Break-Even Units" value={`${breakEvenUnits.toLocaleString()}`} big />
        <Result label="Break-Even Revenue" value={fmt(breakEvenRevenue)} />
        <Result label="Contribution Margin" value={fmt(contributionMargin)} />
        <Result label="Contribution Margin %" value={pct(pricePerUnit > 0 ? (contributionMargin / pricePerUnit) * 100 : 0)} />
      </div>
    </div>
  );
}

export function InvoiceCalc() {
  const [items, setItems] = useState([
    { desc: 'Consulting Services', qty: 10, rate: 150 },
    { desc: 'Design Work', qty: 5, rate: 200 },
  ]);
  const [taxRate, setTaxRate] = useState(8.5);

  const subtotal = items.reduce((s, item) => s + item.qty * item.rate, 0);
  const tax = subtotal * taxRate / 100;
  const total = subtotal + tax;

  const updateItem = (idx: number, field: 'desc' | 'qty' | 'rate', val: string) => {
    const updated = [...items];
    if (field === 'desc') updated[idx] = { ...updated[idx], desc: val };
    else updated[idx] = { ...updated[idx], [field]: parseFloat(val) || 0 };
    setItems(updated);
  };

  return (
    <div>
      <div className="space-y-2 mb-4">
        {items.map((item, idx) => (
          <div key={idx} className="grid grid-cols-5 gap-2 items-end">
            <div className="col-span-2"><label className="text-xs text-gray-500">Description</label><input value={item.desc} onChange={e => updateItem(idx, 'desc', e.target.value)} className="input-field text-sm" /></div>
            <div><label className="text-xs text-gray-500">Qty</label><input type="number" value={item.qty} onChange={e => updateItem(idx, 'qty', e.target.value)} className="input-field text-sm" /></div>
            <div><label className="text-xs text-gray-500">Rate</label><input type="number" value={item.rate} onChange={e => updateItem(idx, 'rate', e.target.value)} className="input-field text-sm" /></div>
            <div className="text-right font-bold pb-2">{fmt(item.qty * item.rate)}</div>
          </div>
        ))}
        <button onClick={() => setItems([...items, { desc: '', qty: 0, rate: 0 }])} className="btn-primary rounded-lg text-sm">+ Add Item</button>
      </div>
      <Input label="Tax Rate" value={taxRate} onChange={v => setTaxRate(+v)} suffix="%" />
      <div className="result-box mt-4">
        <Result label="Subtotal" value={fmt(subtotal)} />
        <Result label="Tax" value={fmt(tax)} />
        <Result label="Total" value={fmt(total)} big />
      </div>
    </div>
  );
}

export function CurrencyCalc() {
  const [amount, setAmount] = useState(1000);
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('EUR');

  const currencies = Object.keys(CURRENCY_RATES);
  const fromRate = CURRENCY_RATES[from] || 1;
  const toRate = CURRENCY_RATES[to] || 1;
  const converted = (amount / fromRate) * toRate;

  const currOpts = currencies.map(c => ({ value: c, label: c }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Input label="Amount" value={amount} onChange={v => setAmount(+v)} />
        <Sel label="From Currency" value={from} onChange={setFrom} options={currOpts} />
        <Sel label="To Currency" value={to} onChange={setTo} options={currOpts} />
      </div>
      <div className="result-box">
        <Result label={`${amount} ${from} =`} value={`${converted.toFixed(2)} ${to}`} big />
        <Result label="Exchange Rate" value={`1 ${from} = ${(toRate / fromRate).toFixed(4)} ${to}`} />
      </div>
    </div>
  );
}

export function StockReturnCalc() {
  const [purchase, setPurchase] = useState(5000);
  const [sale, setSale] = useState(7500);
  const [dividends, setDividends] = useState(200);
  const [years, setYears] = useState(3);

  const totalReturn = sale + dividends - purchase;
  const totalReturnPct = purchase > 0 ? (totalReturn / purchase) * 100 : 0;
  const annualized = years > 0 ? (Math.pow(1 + totalReturnPct / 100, 1 / years) - 1) * 100 : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Input label="Purchase Price" value={purchase} onChange={v => setPurchase(+v)} prefix="$" />
        <Input label="Sale Price" value={sale} onChange={v => setSale(+v)} prefix="$" />
        <Input label="Dividends Received" value={dividends} onChange={v => setDividends(+v)} prefix="$" />
        <Input label="Years Held" value={years} onChange={v => setYears(+v)} />
      </div>
      <div className="result-box">
        <Result label="Total Return" value={fmt(totalReturn)} big />
        <Result label="Return %" value={pct(totalReturnPct)} />
        <Result label="Annualized Return" value={pct(annualized)} />
        <Result label="Dividend Yield Contrib" value={fmt(dividends)} />
      </div>
    </div>
  );
}
