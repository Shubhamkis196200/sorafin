import { useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, AreaChart, Area, XAxis, YAxis } from 'recharts';
import { federalTax, STATE_TAX, COL_INDEX, fmt, pct } from '../../utils/finance';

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

const COLORS = ['#166534', '#CA8A04', '#dc2626', '#0369a1', '#7c3aed'];

export function BudgetPlannerCalc() {
  const [income, setIncome] = useState(5000);

  const needs = income * 0.5;
  const wants = income * 0.3;
  const savings = income * 0.2;
  const data = [
    { name: 'Needs (50%)', value: needs },
    { name: 'Wants (30%)', value: wants },
    { name: 'Savings (20%)', value: savings },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Input label="Monthly After-Tax Income" value={income} onChange={v => setIncome(+v)} prefix="$" />
        <div className="result-box mt-4">
          <div className="space-y-3">
            <div className="flex justify-between p-3 bg-green-50 rounded"><span className="font-semibold text-green-800">🏠 Needs (50%)</span><span className="font-bold text-green-800">{fmt(needs)}</span></div>
            <div className="flex justify-between p-3 bg-yellow-50 rounded"><span className="font-semibold text-yellow-700">🎉 Wants (30%)</span><span className="font-bold text-yellow-700">{fmt(wants)}</span></div>
            <div className="flex justify-between p-3 bg-blue-50 rounded"><span className="font-semibold text-blue-700">💰 Savings (20%)</span><span className="font-bold text-blue-700">{fmt(savings)}</span></div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center">
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie data={data} dataKey="value" cx="50%" cy="50%" outerRadius={100} label={({ name }) => name}>
              {data.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
            </Pie>
            <Tooltip formatter={(v: number | undefined) => v !== undefined ? fmt(v) : ""} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function NetWorthCalc() {
  const [cash, setCash] = useState(15000);
  const [investments, setInvestments] = useState(50000);
  const [property, setProperty] = useState(300000);
  const [other, setOther] = useState(10000);
  const [mortgage, setMortgage] = useState(250000);
  const [loans, setLoans] = useState(20000);
  const [cc, setCc] = useState(3000);
  const [otherDebt, setOtherDebt] = useState(0);

  const assets = cash + investments + property + other;
  const liabilities = mortgage + loans + cc + otherDebt;
  const netWorth = assets - liabilities;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <h3 className="font-bold text-green-900 mb-3">Assets</h3>
        <Input label="Cash & Savings" value={cash} onChange={v => setCash(+v)} prefix="$" />
        <Input label="Investments & Retirement" value={investments} onChange={v => setInvestments(+v)} prefix="$" />
        <Input label="Property Value" value={property} onChange={v => setProperty(+v)} prefix="$" />
        <Input label="Other Assets" value={other} onChange={v => setOther(+v)} prefix="$" />
        <h3 className="font-bold text-red-700 mb-3 mt-6">Liabilities</h3>
        <Input label="Mortgage" value={mortgage} onChange={v => setMortgage(+v)} prefix="$" />
        <Input label="Student/Auto Loans" value={loans} onChange={v => setLoans(+v)} prefix="$" />
        <Input label="Credit Card Debt" value={cc} onChange={v => setCc(+v)} prefix="$" />
        <Input label="Other Debt" value={otherDebt} onChange={v => setOtherDebt(+v)} prefix="$" />
      </div>
      <div className="result-box">
        <Result label="Net Worth" value={fmt(netWorth)} big />
        <Result label="Total Assets" value={fmt(assets)} />
        <Result label="Total Liabilities" value={fmt(liabilities)} />
        <Result label="Asset-to-Debt Ratio" value={liabilities > 0 ? `${(assets / liabilities).toFixed(2)}x` : '∞'} />
      </div>
    </div>
  );
}

export function PaycheckCalc() {
  const [salary, setSalary] = useState(75000);
  const [state, setState] = useState('CA');
  const [status, setStatus] = useState('single');
  const [freq, setFreq] = useState('biweekly');

  const fed = federalTax(salary, status as 'single' | 'married');
  const stateTaxRate = STATE_TAX[state] || 0;
  const stateTaxAmt = salary * stateTaxRate / 100;
  const fica = Math.min(salary, 168600) * 0.0765;
  const totalTax = fed.tax + stateTaxAmt + fica;
  const netAnnual = salary - totalTax;
  const periods = freq === 'weekly' ? 52 : freq === 'biweekly' ? 26 : freq === 'semimonthly' ? 24 : 12;
  const perPeriod = netAnnual / periods;

  const stateOptions = Object.keys(STATE_TAX).map(s => ({ value: s, label: s }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Input label="Annual Gross Salary" value={salary} onChange={v => setSalary(+v)} prefix="$" />
        <Sel label="Filing Status" value={status} onChange={setStatus} options={[{ value: 'single', label: 'Single' }, { value: 'married', label: 'Married Filing Jointly' }]} />
        <Sel label="State" value={state} onChange={setState} options={stateOptions} />
        <Sel label="Pay Frequency" value={freq} onChange={setFreq} options={[
          { value: 'weekly', label: 'Weekly' }, { value: 'biweekly', label: 'Biweekly' },
          { value: 'semimonthly', label: 'Semi-Monthly' }, { value: 'monthly', label: 'Monthly' },
        ]} />
      </div>
      <div className="result-box">
        <Result label="Take-Home Per Paycheck" value={fmt(perPeriod)} big />
        <Result label="Annual Net Pay" value={fmt(netAnnual)} />
        <Result label="Federal Tax" value={fmt(fed.tax)} />
        <Result label="State Tax" value={fmt(stateTaxAmt)} />
        <Result label="FICA (SS + Medicare)" value={fmt(fica)} />
        <Result label="Effective Tax Rate" value={pct(totalTax / salary * 100)} />
      </div>
    </div>
  );
}

export function HourlyToSalaryCalc() {
  const [hourly, setHourly] = useState(25);
  const [hours, setHours] = useState(40);
  const [weeks, setWeeks] = useState(52);

  const annual = hourly * hours * weeks;
  const monthly = annual / 12;
  const biweekly = annual / 26;
  const daily = hourly * hours / 5;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Input label="Hourly Rate" value={hourly} onChange={v => setHourly(+v)} prefix="$" />
        <Input label="Hours Per Week" value={hours} onChange={v => setHours(+v)} />
        <Input label="Weeks Per Year" value={weeks} onChange={v => setWeeks(+v)} />
      </div>
      <div className="result-box">
        <Result label="Annual Salary" value={fmt(annual)} big />
        <Result label="Monthly" value={fmt(monthly)} />
        <Result label="Biweekly" value={fmt(biweekly)} />
        <Result label="Daily" value={fmt(daily)} />
      </div>
    </div>
  );
}

export function CostOfLivingCalc() {
  const cities = Object.keys(COL_INDEX);
  const [from, setFrom] = useState('New York');
  const [to, setTo] = useState('Austin');
  const [salary, setSalary] = useState(100000);

  const fromIdx = COL_INDEX[from] || 100;
  const toIdx = COL_INDEX[to] || 100;
  const equiv = salary * (toIdx / fromIdx);
  const diff = equiv - salary;

  const cityOpts = cities.map(c => ({ value: c, label: c }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Input label="Current Salary" value={salary} onChange={v => setSalary(+v)} prefix="$" />
        <Sel label="Current City" value={from} onChange={setFrom} options={cityOpts} />
        <Sel label="Target City" value={to} onChange={setTo} options={cityOpts} />
      </div>
      <div className="result-box">
        <Result label="Equivalent Salary Needed" value={fmt(equiv)} big />
        <Result label="Difference" value={`${diff >= 0 ? '+' : ''}${fmt(diff)}`} />
        <Result label={`${from} Index`} value={`${fromIdx}`} />
        <Result label={`${to} Index`} value={`${toIdx}`} />
        <Result label="Cost Difference" value={pct(((toIdx - fromIdx) / fromIdx) * 100)} />
      </div>
    </div>
  );
}

export function TipCalc() {
  const [bill, setBill] = useState(85);
  const [tipPct, setTipPct] = useState(18);
  const [people, setPeople] = useState(2);

  const tip = bill * tipPct / 100;
  const total = bill + tip;
  const perPerson = total / people;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Input label="Bill Amount" value={bill} onChange={v => setBill(+v)} prefix="$" />
        <Input label="Tip Percentage" value={tipPct} onChange={v => setTipPct(+v)} suffix="%" />
        <Input label="Split Between" value={people} onChange={v => setPeople(+v)} suffix="people" />
      </div>
      <div className="result-box">
        <Result label="Tip Amount" value={fmt(tip)} />
        <Result label="Total" value={fmt(total)} big />
        <Result label="Per Person" value={fmt(perPerson)} />
        <div className="mt-4 flex gap-2">
          {[15, 18, 20, 25].map(p => (
            <button key={p} onClick={() => setTipPct(p)} className={`px-3 py-1 rounded-full text-sm font-medium ${tipPct === p ? 'bg-green-800 text-white' : 'bg-gray-100 text-gray-700'}`}>{p}%</button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function InflationCalc() {
  const [amount, setAmount] = useState(100000);
  const [rate, setRate] = useState(3);
  const [years, setYears] = useState(20);

  const futureValue = amount / Math.pow(1 + rate / 100, years);
  const lost = amount - futureValue;
  const chartData = Array.from({ length: years + 1 }, (_, i) => ({
    year: i, value: Math.round(amount / Math.pow(1 + rate / 100, i)),
  }));

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <Input label="Current Amount" value={amount} onChange={v => setAmount(+v)} prefix="$" />
          <Input label="Inflation Rate" value={rate} onChange={v => setRate(+v)} suffix="%" />
          <Input label="Years" value={years} onChange={v => setYears(+v)} />
        </div>
        <div className="result-box">
          <Result label="Purchasing Power In Future" value={fmt(futureValue)} big />
          <Result label="Purchasing Power Lost" value={fmt(lost)} />
          <Result label="Percentage Lost" value={pct(lost / amount * 100)} />
        </div>
      </div>
      <div className="mt-8">
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={chartData}>
            <XAxis dataKey="year" />
            <YAxis tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
            <Tooltip formatter={(v: number | undefined) => v !== undefined ? fmt(v) : ""} />
            <Area type="monotone" dataKey="value" stroke="#dc2626" fill="#fecaca" name="Purchasing Power" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function OpportunityCostCalc() {
  const [optA, setOptA] = useState(500);
  const [optB, setOptB] = useState(500);
  const [rateA, setRateA] = useState(7);
  const [rateB, setRateB] = useState(5);
  const [years, setYears] = useState(10);

  const fvA = optA * 12 * years * Math.pow(1 + rateA / 100, years);
  const fvB = optB * 12 * years * Math.pow(1 + rateB / 100, years);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="p-4 border-2 border-green-200 rounded-xl">
        <h3 className="font-bold text-green-900 mb-3">Option A</h3>
        <Input label="Monthly Amount" value={optA} onChange={v => setOptA(+v)} prefix="$" />
        <Input label="Expected Return" value={rateA} onChange={v => setRateA(+v)} suffix="%" />
        <div className="result-box mt-2"><Result label="Future Value" value={fmt(fvA)} /></div>
      </div>
      <div className="p-4 border-2 border-yellow-200 rounded-xl">
        <h3 className="font-bold text-yellow-700 mb-3">Option B</h3>
        <Input label="Monthly Amount" value={optB} onChange={v => setOptB(+v)} prefix="$" />
        <Input label="Expected Return" value={rateB} onChange={v => setRateB(+v)} suffix="%" />
        <div className="result-box mt-2"><Result label="Future Value" value={fmt(fvB)} /></div>
      </div>
      <div className="md:col-span-2">
        <Input label="Time Horizon (years)" value={years} onChange={v => setYears(+v)} />
        <div className="p-4 bg-yellow-50 rounded-xl mt-2">
          <p className="font-bold text-green-900">Opportunity Cost: {fmt(Math.abs(fvA - fvB))}</p>
          <p className="text-sm text-gray-600">{fvA > fvB ? 'Option A' : 'Option B'} is projected to be worth more.</p>
        </div>
      </div>
    </div>
  );
}

export function SubscriptionTrackerCalc() {
  const [subs, setSubs] = useState([
    { name: 'Netflix', cost: 15.49 },
    { name: 'Spotify', cost: 10.99 },
    { name: 'Gym', cost: 39.99 },
    { name: 'iCloud', cost: 2.99 },
  ]);

  const monthly = subs.reduce((s, sub) => s + sub.cost, 0);
  const annual = monthly * 12;

  const addSub = () => setSubs([...subs, { name: '', cost: 0 }]);
  const removeSub = (i: number) => setSubs(subs.filter((_, idx) => idx !== i));
  const updateSub = (i: number, field: 'name' | 'cost', val: string) => {
    const updated = [...subs];
    if (field === 'name') updated[i] = { ...updated[i], name: val };
    else updated[i] = { ...updated[i], cost: parseFloat(val) || 0 };
    setSubs(updated);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        {subs.map((sub, i) => (
          <div key={i} className="flex gap-2 mb-2">
            <input value={sub.name} onChange={e => updateSub(i, 'name', e.target.value)} className="input-field flex-1" placeholder="Name" />
            <input type="number" value={sub.cost} onChange={e => updateSub(i, 'cost', e.target.value)} className="input-field w-24" placeholder="$/mo" />
            <button onClick={() => removeSub(i)} className="text-red-500 px-2 font-bold">×</button>
          </div>
        ))}
        <button onClick={addSub} className="btn-primary rounded-lg mt-2 text-sm">+ Add Subscription</button>
      </div>
      <div className="result-box">
        <Result label="Monthly Total" value={fmt(monthly)} big />
        <Result label="Annual Total" value={fmt(annual)} />
        <Result label="5-Year Cost" value={fmt(annual * 5)} />
        <Result label="Number of Subscriptions" value={`${subs.length}`} />
      </div>
    </div>
  );
}

export function SavingsRateCalc() {
  const [income, setIncome] = useState(6000);
  const [savings, setSavings] = useState(1200);

  const rate = income > 0 ? (savings / income) * 100 : 0;
  const getLevel = (r: number) => r >= 50 ? '🔥 Exceptional' : r >= 30 ? '🌟 Excellent' : r >= 20 ? '✅ Good' : r >= 10 ? '⚠️ Fair' : '❌ Needs Improvement';

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Input label="Monthly After-Tax Income" value={income} onChange={v => setIncome(+v)} prefix="$" />
        <Input label="Monthly Savings" value={savings} onChange={v => setSavings(+v)} prefix="$" />
      </div>
      <div className="result-box">
        <div className="text-sm text-gray-600">Your Savings Rate</div>
        <div className="text-5xl font-extrabold text-green-800">{pct(rate)}</div>
        <p className="mt-2 text-lg font-semibold">{getLevel(rate)}</p>
        <div className="mt-4 text-sm text-gray-600">
          <p>Monthly spending: {fmt(income - savings)}</p>
          <p>Annual savings: {fmt(savings * 12)}</p>
        </div>
      </div>
    </div>
  );
}
