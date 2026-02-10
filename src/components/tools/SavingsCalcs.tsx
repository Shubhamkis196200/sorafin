import { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { compoundInterest, futureValue, fmt, pct } from '../../utils/finance';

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

function Result({ label, value, big }: { label: string; value: string; big?: boolean }) {
  return (
    <div className="mb-3">
      <div className="text-sm text-gray-600">{label}</div>
      <div className={big ? 'result-highlight' : 'text-xl font-bold text-green-800'}>{value}</div>
    </div>
  );
}

export function CompoundInterestCalc() {
  const [p, setP] = useState(10000);
  const [r, setR] = useState(7);
  const [y, setY] = useState(20);
  const [monthly, setMonthly] = useState(500);
  const [comp, setComp] = useState(12);

  const fv = futureValue(p, monthly, r, y);
  const totalContrib = p + monthly * 12 * y;
  const earnings = fv - totalContrib;
  const chartData = Array.from({ length: y + 1 }, (_, i) => {
    const val = futureValue(p, monthly, r, i);
    const contrib = p + monthly * 12 * i;
    return { year: i, total: Math.round(val), contributions: Math.round(contrib), growth: Math.round(val - contrib) };
  });

  

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <Input label="Initial Investment" value={p} onChange={v => setP(+v)} prefix="$" />
          <Input label="Monthly Contribution" value={monthly} onChange={v => setMonthly(+v)} prefix="$" />
          <Input label="Annual Return Rate" value={r} onChange={v => setR(+v)} suffix="%" />
          <Input label="Years" value={y} onChange={v => setY(+v)} />
          <Input label="Compounds Per Year" value={comp} onChange={v => setComp(+v)} />
        </div>
        <div className="result-box">
          <Result label="Future Value" value={fmt(fv)} big />
          <Result label="Total Contributions" value={fmt(totalContrib)} />
          <Result label="Total Interest Earned" value={fmt(earnings)} />
          <Result label="Return on Investment" value={pct(totalContrib > 0 ? (earnings / totalContrib) * 100 : 0)} />
        </div>
      </div>
      <div className="mt-8">
        <h3 className="text-lg font-bold text-green-900 mb-4">Growth Over Time</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={chartData}>
            <XAxis dataKey="year" />
            <YAxis tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
            <Tooltip formatter={(v: number | undefined) => v !== undefined ? fmt(v) : ""} />
            <Legend />
            <Area type="monotone" dataKey="contributions" stackId="1" stroke="#CA8A04" fill="#FEF9C3" name="Contributions" />
            <Area type="monotone" dataKey="growth" stackId="1" stroke="#166534" fill="#dcfce7" name="Interest Earned" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function SavingsGoalCalc() {
  const [goal, setGoal] = useState(50000);
  const [saved, setSaved] = useState(5000);
  const [years, setYears] = useState(5);
  const [rate, setRate] = useState(5);

  const remaining = Math.max(0, goal - saved);
  const r = rate / 100 / 12;
  const n = years * 12;
  const monthlyNeeded = r > 0
    ? (remaining - saved * (Math.pow(1 + r, n) - 1)) / ((Math.pow(1 + r, n) - 1) / r)
    : remaining / n;
  const actual = Math.max(0, monthlyNeeded);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Input label="Savings Goal" value={goal} onChange={v => setGoal(+v)} prefix="$" />
        <Input label="Current Savings" value={saved} onChange={v => setSaved(+v)} prefix="$" />
        <Input label="Time Frame (years)" value={years} onChange={v => setYears(+v)} />
        <Input label="Expected Return" value={rate} onChange={v => setRate(+v)} suffix="%" />
      </div>
      <div className="result-box">
        <Result label="Monthly Savings Needed" value={fmt(actual)} big />
        <Result label="Remaining to Save" value={fmt(remaining)} />
        <Result label="Total Months" value={`${n} months`} />
        <Result label="Weekly Amount" value={fmt(actual * 12 / 52)} />
      </div>
    </div>
  );
}

export function InvestmentReturnCalc() {
  const [p, setP] = useState(25000);
  const [monthly, setMonthly] = useState(500);
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(25);

  const fv = futureValue(p, monthly, rate, years);
  const totalContrib = p + monthly * 12 * years;
  const chartData = Array.from({ length: years + 1 }, (_, i) => ({
    year: i, value: Math.round(futureValue(p, monthly, rate, i)),
  }));

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <Input label="Initial Investment" value={p} onChange={v => setP(+v)} prefix="$" />
          <Input label="Monthly Contribution" value={monthly} onChange={v => setMonthly(+v)} prefix="$" />
          <Input label="Expected Annual Return" value={rate} onChange={v => setRate(+v)} suffix="%" />
          <Input label="Investment Period (years)" value={years} onChange={v => setYears(+v)} />
        </div>
        <div className="result-box">
          <Result label="Future Value" value={fmt(fv)} big />
          <Result label="Total Contributions" value={fmt(totalContrib)} />
          <Result label="Total Returns" value={fmt(fv - totalContrib)} />
        </div>
      </div>
      <div className="mt-8">
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={chartData}>
            <XAxis dataKey="year" />
            <YAxis tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
            <Tooltip formatter={(v: number | undefined) => v !== undefined ? fmt(v) : ""} />
            <Area type="monotone" dataKey="value" stroke="#166534" fill="#dcfce7" name="Portfolio Value" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function RetirementCalc() {
  const [age, setAge] = useState(30);
  const [retireAge, setRetireAge] = useState(65);
  const [saved, setSaved] = useState(50000);
  const [monthly, setMonthly] = useState(1000);
  const [rate, setRate] = useState(7);
  const [spending, setSpending] = useState(50000);

  const years = retireAge - age;
  const fv = futureValue(saved, monthly, rate, years);
  const annualWithdraw = fv * 0.04;
  const ready = annualWithdraw >= spending;
  const chartData = Array.from({ length: years + 1 }, (_, i) => ({
    age: age + i, value: Math.round(futureValue(saved, monthly, rate, i)),
  }));

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <Input label="Current Age" value={age} onChange={v => setAge(+v)} />
          <Input label="Retirement Age" value={retireAge} onChange={v => setRetireAge(+v)} />
          <Input label="Current Savings" value={saved} onChange={v => setSaved(+v)} prefix="$" />
          <Input label="Monthly Contribution" value={monthly} onChange={v => setMonthly(+v)} prefix="$" />
          <Input label="Expected Return" value={rate} onChange={v => setRate(+v)} suffix="%" />
          <Input label="Annual Spending in Retirement" value={spending} onChange={v => setSpending(+v)} prefix="$" />
        </div>
        <div className="result-box">
          <Result label="Projected Nest Egg" value={fmt(fv)} big />
          <Result label="Annual Income (4% Rule)" value={fmt(annualWithdraw)} />
          <Result label="Monthly Income" value={fmt(annualWithdraw / 12)} />
          <p className={`mt-2 font-bold ${ready ? 'text-green-700' : 'text-red-600'}`}>
            {ready ? `✅ On track! ${fmt(annualWithdraw - spending)}/year surplus` : `⚠️ Shortfall of ${fmt(spending - annualWithdraw)}/year`}
          </p>
        </div>
      </div>
      <div className="mt-8">
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={chartData}>
            <XAxis dataKey="age" />
            <YAxis tickFormatter={v => `$${(v/1000000).toFixed(1)}M`} />
            <Tooltip formatter={(v: number | undefined) => v !== undefined ? fmt(v) : ""} />
            <Area type="monotone" dataKey="value" stroke="#166534" fill="#dcfce7" name="Nest Egg" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function FourOhOneKCalc() {
  const [salary, setSalary] = useState(75000);
  const [contrib, setContrib] = useState(10);
  const [match, setMatch] = useState(50);
  const [matchMax, setMatchMax] = useState(6);
  const [rate, setRate] = useState(7);
  const [years, setYears] = useState(30);
  const [current, setCurrent] = useState(25000);

  const empContrib = salary * (contrib / 100) / 12;
  const matchPct = Math.min(contrib, matchMax) * (match / 100);
  const employerMatch = salary * (matchPct / 100) / 12;
  const totalMonthly = empContrib + employerMatch;
  const fv = futureValue(current, totalMonthly, rate, years);
  const chartData = Array.from({ length: years + 1 }, (_, i) => ({
    year: i, value: Math.round(futureValue(current, totalMonthly, rate, i)),
  }));

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <Input label="Annual Salary" value={salary} onChange={v => setSalary(+v)} prefix="$" />
          <Input label="Your Contribution" value={contrib} onChange={v => setContrib(+v)} suffix="%" />
          <Input label="Employer Match" value={match} onChange={v => setMatch(+v)} suffix="%" />
          <Input label="Match Up To" value={matchMax} onChange={v => setMatchMax(+v)} suffix="%" />
          <Input label="Expected Return" value={rate} onChange={v => setRate(+v)} suffix="%" />
          <Input label="Years to Retirement" value={years} onChange={v => setYears(+v)} />
          <Input label="Current Balance" value={current} onChange={v => setCurrent(+v)} prefix="$" />
        </div>
        <div className="result-box">
          <Result label="Projected Balance" value={fmt(fv)} big />
          <Result label="Your Monthly Contribution" value={fmt(empContrib)} />
          <Result label="Employer Monthly Match" value={fmt(employerMatch)} />
          <Result label="Total Monthly" value={fmt(totalMonthly)} />
          <Result label="Free Money (Employer)" value={fmt(employerMatch * 12 * years)} />
        </div>
      </div>
      <div className="mt-8">
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={chartData}>
            <XAxis dataKey="year" />
            <YAxis tickFormatter={v => `$${(v/1000000).toFixed(1)}M`} />
            <Tooltip formatter={(v: number | undefined) => v !== undefined ? fmt(v) : ""} />
            <Area type="monotone" dataKey="value" stroke="#166534" fill="#dcfce7" name="401(k) Balance" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function RothIRACalc() {
  const [annual, setAnnual] = useState(7000);
  const [current, setCurrent] = useState(15000);
  const [rate, setRate] = useState(7);
  const [years, setYears] = useState(30);

  const monthly = annual / 12;
  const fv = futureValue(current, monthly, rate, years);
  const totalContrib = current + annual * years;
  const taxFreeGrowth = fv - totalContrib;
  const chartData = Array.from({ length: years + 1 }, (_, i) => ({
    year: i, value: Math.round(futureValue(current, monthly, rate, i)),
  }));

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <Input label="Annual Contribution" value={annual} onChange={v => setAnnual(+v)} prefix="$" />
          <Input label="Current Balance" value={current} onChange={v => setCurrent(+v)} prefix="$" />
          <Input label="Expected Return" value={rate} onChange={v => setRate(+v)} suffix="%" />
          <Input label="Years to Retirement" value={years} onChange={v => setYears(+v)} />
        </div>
        <div className="result-box">
          <Result label="Future Value (Tax-Free!)" value={fmt(fv)} big />
          <Result label="Total Contributions" value={fmt(totalContrib)} />
          <Result label="Tax-Free Growth" value={fmt(taxFreeGrowth)} />
          <Result label="Monthly Income (4% Rule)" value={fmt(fv * 0.04 / 12)} />
        </div>
      </div>
      <div className="mt-8">
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={chartData}>
            <XAxis dataKey="year" />
            <YAxis tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
            <Tooltip formatter={(v: number | undefined) => v !== undefined ? fmt(v) : ""} />
            <Area type="monotone" dataKey="value" stroke="#166534" fill="#dcfce7" name="Roth IRA Balance" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function EmergencyFundCalc() {
  const [housing, setHousing] = useState(1500);
  const [food, setFood] = useState(500);
  const [transport, setTransport] = useState(400);
  const [insurance, setInsurance] = useState(300);
  const [other, setOther] = useState(300);

  const monthly = housing + food + transport + insurance + other;
  const three = monthly * 3;
  const six = monthly * 6;
  const twelve = monthly * 12;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Input label="Housing (Rent/Mortgage)" value={housing} onChange={v => setHousing(+v)} prefix="$" />
        <Input label="Food & Groceries" value={food} onChange={v => setFood(+v)} prefix="$" />
        <Input label="Transportation" value={transport} onChange={v => setTransport(+v)} prefix="$" />
        <Input label="Insurance & Healthcare" value={insurance} onChange={v => setInsurance(+v)} prefix="$" />
        <Input label="Other Essentials" value={other} onChange={v => setOther(+v)} prefix="$" />
      </div>
      <div className="result-box">
        <Result label="Monthly Essentials" value={fmt(monthly)} />
        <div className="mt-4 space-y-3">
          <div className="p-3 bg-yellow-50 rounded-lg">
            <div className="text-sm text-yellow-700 font-semibold">3-Month Fund (Minimum)</div>
            <div className="text-2xl font-bold text-yellow-700">{fmt(three)}</div>
          </div>
          <div className="p-3 bg-green-50 rounded-lg border-2 border-green-500">
            <div className="text-sm text-green-700 font-semibold">6-Month Fund (Recommended)</div>
            <div className="text-2xl font-bold text-green-700">{fmt(six)}</div>
          </div>
          <div className="p-3 bg-blue-50 rounded-lg">
            <div className="text-sm text-blue-700 font-semibold">12-Month Fund (Conservative)</div>
            <div className="text-2xl font-bold text-blue-700">{fmt(twelve)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CDCalc() {
  const [deposit, setDeposit] = useState(10000);
  const [apy, setApy] = useState(4.5);
  const [months, setMonths] = useState(12);

  const maturity = deposit * Math.pow(1 + apy / 100, months / 12);
  const interest = maturity - deposit;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Input label="Deposit Amount" value={deposit} onChange={v => setDeposit(+v)} prefix="$" />
        <Input label="APY" value={apy} onChange={v => setApy(+v)} suffix="%" />
        <Input label="Term (months)" value={months} onChange={v => setMonths(+v)} />
      </div>
      <div className="result-box">
        <Result label="Maturity Value" value={fmt(maturity)} big />
        <Result label="Interest Earned" value={fmt(interest)} />
        <Result label="Effective Monthly Rate" value={pct(apy / 12)} />
      </div>
    </div>
  );
}

export function RuleOf72Calc() {
  const [rate, setRate] = useState(7);

  const years = rate > 0 ? 72 / rate : 0;
  const rates = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Input label="Annual Return Rate" value={rate} onChange={v => setRate(+v)} suffix="%" />
        <div className="result-box mt-4">
          <Result label="Years to Double Your Money" value={years > 0 ? `${years.toFixed(1)} years` : 'N/A'} big />
        </div>
      </div>
      <div>
        <h3 className="font-bold text-green-900 mb-3">Reference Table</h3>
        <table className="w-full text-sm">
          <thead><tr className="bg-green-50"><th className="p-2 text-left">Rate</th><th className="p-2 text-right">Years to Double</th></tr></thead>
          <tbody>
            {rates.map(r => (
              <tr key={r} className={`border-b ${r === Math.round(rate) ? 'bg-yellow-50 font-bold' : ''}`}>
                <td className="p-2">{r}%</td>
                <td className="p-2 text-right">{(72 / r).toFixed(1)} years</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function DCACalc() {
  const [lump, setLump] = useState(12000);
  const [monthly, setMonthly] = useState(1000);
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(10);

  const lumpFV = compoundInterest(lump, rate, 12, years);
  const dcaFV = futureValue(0, monthly, rate, years);
  const dcaContrib = monthly * 12 * years;
  const chartData = Array.from({ length: years + 1 }, (_, i) => ({
    year: i,
    lumpSum: Math.round(compoundInterest(lump, rate, 12, i)),
    dca: Math.round(futureValue(0, monthly, rate, i)),
  }));

  void BarChart; void Bar; void Legend;

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <Input label="Lump Sum Amount" value={lump} onChange={v => setLump(+v)} prefix="$" />
          <Input label="Monthly DCA Amount" value={monthly} onChange={v => setMonthly(+v)} prefix="$" />
          <Input label="Expected Annual Return" value={rate} onChange={v => setRate(+v)} suffix="%" />
          <Input label="Time Period (years)" value={years} onChange={v => setYears(+v)} />
        </div>
        <div className="result-box">
          <div className="mb-4">
            <div className="text-sm text-gray-600">Lump Sum Final Value</div>
            <div className="text-2xl font-bold text-green-800">{fmt(lumpFV)}</div>
            <div className="text-xs text-gray-500">Invested: {fmt(lump)}</div>
          </div>
          <div>
            <div className="text-sm text-gray-600">DCA Final Value</div>
            <div className="text-2xl font-bold text-yellow-700">{fmt(dcaFV)}</div>
            <div className="text-xs text-gray-500">Invested: {fmt(dcaContrib)}</div>
          </div>
          <p className="mt-4 text-sm text-gray-600">
            {lumpFV > dcaFV ? 'Lump sum wins' : 'DCA wins'} by {fmt(Math.abs(lumpFV - dcaFV))}
          </p>
        </div>
      </div>
      <div className="mt-8">
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={chartData}>
            <XAxis dataKey="year" />
            <YAxis tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
            <Tooltip formatter={(v: number | undefined) => v !== undefined ? fmt(v) : ""} />
            <Legend />
            <Area type="monotone" dataKey="lumpSum" stroke="#166534" fill="#dcfce7" name="Lump Sum" />
            <Area type="monotone" dataKey="dca" stroke="#CA8A04" fill="#FEF9C3" name="DCA" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
