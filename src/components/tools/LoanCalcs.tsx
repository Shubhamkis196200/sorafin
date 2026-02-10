import { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { monthlyPayment, amortizationSchedule, fmt, pct } from '../../utils/finance';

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

export function MortgageCalc() {
  const [p, setP] = useState(400000);
  const [r, setR] = useState(6.5);
  const [y, setY] = useState(30);
  const [dp, setDp] = useState(20);

  const loan = p * (1 - dp / 100);
  const mp = monthlyPayment(loan, r, y);
  const total = mp * y * 12;
  const interest = total - loan;
  const sched = amortizationSchedule(loan, r, y);
  const chartData = sched.filter((_, i) => i % 12 === 11).map(s => ({
    year: Math.ceil(s.month / 12), balance: Math.round(s.balance), paid: Math.round(loan - s.balance),
  }));

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <Input label="Home Price" value={p} onChange={v => setP(+v)} prefix="$" />
          <Input label="Down Payment" value={dp} onChange={v => setDp(+v)} suffix="%" />
          <Input label="Interest Rate" value={r} onChange={v => setR(+v)} suffix="%" />
          <Input label="Loan Term (years)" value={y} onChange={v => setY(+v)} />
        </div>
        <div className="result-box">
          <Result label="Monthly Payment" value={fmt(mp)} big />
          <Result label="Loan Amount" value={fmt(loan)} />
          <Result label="Total Interest" value={fmt(interest)} />
          <Result label="Total Cost" value={fmt(total)} />
          <Result label="Down Payment" value={fmt(p * dp / 100)} />
        </div>
      </div>
      <div className="mt-8">
        <h3 className="text-lg font-bold text-green-900 mb-4">Loan Balance Over Time</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={chartData}>
            <XAxis dataKey="year" />
            <YAxis tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
            <Tooltip formatter={(v: number | undefined) => v !== undefined ? fmt(v) : ""} />
            <Area type="monotone" dataKey="balance" stroke="#166534" fill="#dcfce7" name="Remaining Balance" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-8">
        <h3 className="text-lg font-bold text-green-900 mb-4">Amortization Schedule (First 12 Months)</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="bg-green-50"><th className="p-2 text-left">Month</th><th className="p-2 text-right">Payment</th><th className="p-2 text-right">Principal</th><th className="p-2 text-right">Interest</th><th className="p-2 text-right">Balance</th></tr></thead>
            <tbody>
              {sched.slice(0, 12).map(s => (
                <tr key={s.month} className="border-b"><td className="p-2">{s.month}</td><td className="p-2 text-right">{fmt(s.payment)}</td><td className="p-2 text-right">{fmt(s.principal)}</td><td className="p-2 text-right">{fmt(s.interest)}</td><td className="p-2 text-right">{fmt(s.balance)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function AutoLoanCalc() {
  const [p, setP] = useState(35000);
  const [r, setR] = useState(5.9);
  const [y, setY] = useState(5);
  const [dp, setDp] = useState(10);
  const [trade, setTrade] = useState(0);

  const loan = p * (1 - dp / 100) - trade;
  const mp = monthlyPayment(loan, r, y);
  const total = mp * y * 12;
  const interest = total - loan;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Input label="Vehicle Price" value={p} onChange={v => setP(+v)} prefix="$" />
        <Input label="Down Payment" value={dp} onChange={v => setDp(+v)} suffix="%" />
        <Input label="Trade-in Value" value={trade} onChange={v => setTrade(+v)} prefix="$" />
        <Input label="Interest Rate" value={r} onChange={v => setR(+v)} suffix="%" />
        <Input label="Loan Term (years)" value={y} onChange={v => setY(+v)} />
      </div>
      <div className="result-box">
        <Result label="Monthly Payment" value={fmt(mp)} big />
        <Result label="Loan Amount" value={fmt(loan)} />
        <Result label="Total Interest" value={fmt(interest)} />
        <Result label="Total Cost" value={fmt(total)} />
      </div>
    </div>
  );
}

export function StudentLoanCalc() {
  const [p, setP] = useState(35000);
  const [r, setR] = useState(5.5);
  const [y, setY] = useState(10);

  const mp = monthlyPayment(p, r, y);
  const total = mp * y * 12;
  const interest = total - p;
  const sched = amortizationSchedule(p, r, y);
  const chartData = sched.filter((_, i) => i % 12 === 11).map(s => ({
    year: Math.ceil(s.month / 12), balance: Math.round(s.balance),
  }));

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <Input label="Loan Balance" value={p} onChange={v => setP(+v)} prefix="$" />
          <Input label="Interest Rate" value={r} onChange={v => setR(+v)} suffix="%" />
          <Input label="Loan Term (years)" value={y} onChange={v => setY(+v)} />
        </div>
        <div className="result-box">
          <Result label="Monthly Payment" value={fmt(mp)} big />
          <Result label="Total Interest" value={fmt(interest)} />
          <Result label="Total Paid" value={fmt(total)} />
          <Result label="Payoff Date" value={`${y * 12} months`} />
        </div>
      </div>
      <div className="mt-8">
        <h3 className="text-lg font-bold text-green-900 mb-4">Payoff Timeline</h3>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={chartData}>
            <XAxis dataKey="year" />
            <YAxis tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
            <Tooltip formatter={(v: number | undefined) => v !== undefined ? fmt(v) : ""} />
            <Area type="monotone" dataKey="balance" stroke="#166534" fill="#dcfce7" name="Balance" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function PersonalLoanCalc() {
  const [p, setP] = useState(15000);
  const [r, setR] = useState(9.5);
  const [y, setY] = useState(3);

  const mp = monthlyPayment(p, r, y);
  const total = mp * y * 12;
  const interest = total - p;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Input label="Loan Amount" value={p} onChange={v => setP(+v)} prefix="$" />
        <Input label="Interest Rate" value={r} onChange={v => setR(+v)} suffix="%" />
        <Input label="Loan Term (years)" value={y} onChange={v => setY(+v)} />
      </div>
      <div className="result-box">
        <Result label="Monthly Payment" value={fmt(mp)} big />
        <Result label="Total Interest" value={fmt(interest)} />
        <Result label="Total Cost" value={fmt(total)} />
        <Result label="Interest as % of Loan" value={pct(interest / p * 100)} />
      </div>
    </div>
  );
}

export function LoanComparisonCalc() {
  const [p, setP] = useState(300000);
  const [r1, setR1] = useState(6.5);
  const [y1, setY1] = useState(30);
  const [r2, setR2] = useState(5.8);
  const [y2, setY2] = useState(15);

  const mp1 = monthlyPayment(p, r1, y1);
  const mp2 = monthlyPayment(p, r2, y2);
  const t1 = mp1 * y1 * 12;
  const t2 = mp2 * y2 * 12;

  return (
    <div>
      <Input label="Loan Amount" value={p} onChange={v => setP(+v)} prefix="$" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
        <div className="p-4 border-2 border-green-200 rounded-xl">
          <h3 className="font-bold text-green-900 mb-4">Loan A</h3>
          <Input label="Interest Rate" value={r1} onChange={v => setR1(+v)} suffix="%" />
          <Input label="Term (years)" value={y1} onChange={v => setY1(+v)} />
          <div className="result-box mt-4">
            <Result label="Monthly Payment" value={fmt(mp1)} big />
            <Result label="Total Interest" value={fmt(t1 - p)} />
            <Result label="Total Cost" value={fmt(t1)} />
          </div>
        </div>
        <div className="p-4 border-2 border-yellow-200 rounded-xl">
          <h3 className="font-bold text-yellow-700 mb-4">Loan B</h3>
          <Input label="Interest Rate" value={r2} onChange={v => setR2(+v)} suffix="%" />
          <Input label="Term (years)" value={y2} onChange={v => setY2(+v)} />
          <div className="result-box mt-4">
            <Result label="Monthly Payment" value={fmt(mp2)} big />
            <Result label="Total Interest" value={fmt(t2 - p)} />
            <Result label="Total Cost" value={fmt(t2)} />
          </div>
        </div>
      </div>
      <div className="mt-6 p-4 bg-yellow-50 rounded-xl">
        <p className="font-bold text-green-900">
          {t1 < t2 ? 'Loan A' : 'Loan B'} saves {fmt(Math.abs(t1 - t2))} in total cost
          {mp1 < mp2 ? ` (but Loan A is ${fmt(mp2 - mp1)}/mo less)` : mp2 < mp1 ? ` (but Loan B is ${fmt(mp1 - mp2)}/mo less)` : ''}
        </p>
      </div>
    </div>
  );
}

export function MortgageRefinanceCalc() {
  const [balance, setBalance] = useState(300000);
  const [curRate, setCurRate] = useState(7.0);
  const [curYears, setCurYears] = useState(25);
  const [newRate, setNewRate] = useState(6.0);
  const [newYears, setNewYears] = useState(30);
  const [closingCost, setClosingCost] = useState(5000);

  const curPay = monthlyPayment(balance, curRate, curYears);
  const newPay = monthlyPayment(balance, newRate, newYears);
  const monthlySavings = curPay - newPay;
  const breakEven = monthlySavings > 0 ? Math.ceil(closingCost / monthlySavings) : 0;
  const curTotal = curPay * curYears * 12;
  const newTotal = newPay * newYears * 12 + closingCost;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Input label="Current Balance" value={balance} onChange={v => setBalance(+v)} prefix="$" />
        <Input label="Current Rate" value={curRate} onChange={v => setCurRate(+v)} suffix="%" />
        <Input label="Years Remaining" value={curYears} onChange={v => setCurYears(+v)} />
        <Input label="New Rate" value={newRate} onChange={v => setNewRate(+v)} suffix="%" />
        <Input label="New Term (years)" value={newYears} onChange={v => setNewYears(+v)} />
        <Input label="Closing Costs" value={closingCost} onChange={v => setClosingCost(+v)} prefix="$" />
      </div>
      <div className="result-box">
        <Result label="Monthly Savings" value={fmt(monthlySavings)} big />
        <Result label="Break-Even Point" value={`${breakEven} months`} />
        <Result label="Current Payment" value={fmt(curPay)} />
        <Result label="New Payment" value={fmt(newPay)} />
        <Result label="Lifetime Savings" value={fmt(curTotal - newTotal)} />
        {curTotal - newTotal > 0
          ? <p className="text-green-700 font-semibold mt-2">✅ Refinancing saves you money!</p>
          : <p className="text-red-600 font-semibold mt-2">⚠️ Refinancing may cost more overall</p>}
      </div>
    </div>
  );
}

export function HomeAffordabilityCalc() {
  const [income, setIncome] = useState(80000);
  const [debt, setDebt] = useState(500);
  const [dp, setDp] = useState(60000);
  const [rate, setRate] = useState(6.5);
  const [term, setTerm] = useState(30);

  const monthlyIncome = income / 12;
  const maxPayment28 = monthlyIncome * 0.28;
  const maxPayment36 = monthlyIncome * 0.36 - debt;
  const maxPayment = Math.min(maxPayment28, maxPayment36);
  const r = rate / 100 / 12;
  const n = term * 12;
  const maxLoan = r > 0 ? maxPayment * (Math.pow(1 + r, n) - 1) / (r * Math.pow(1 + r, n)) : maxPayment * n;
  const maxHome = maxLoan + dp;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Input label="Annual Gross Income" value={income} onChange={v => setIncome(+v)} prefix="$" />
        <Input label="Monthly Debt Payments" value={debt} onChange={v => setDebt(+v)} prefix="$" />
        <Input label="Down Payment" value={dp} onChange={v => setDp(+v)} prefix="$" />
        <Input label="Interest Rate" value={rate} onChange={v => setRate(+v)} suffix="%" />
        <Input label="Loan Term (years)" value={term} onChange={v => setTerm(+v)} />
      </div>
      <div className="result-box">
        <Result label="Maximum Home Price" value={fmt(maxHome)} big />
        <Result label="Maximum Loan" value={fmt(maxLoan)} />
        <Result label="Max Monthly Payment" value={fmt(maxPayment)} />
        <Result label="Front-end DTI (28%)" value={fmt(maxPayment28)} />
        <Result label="Back-end DTI (36%)" value={fmt(Math.max(0, maxPayment36))} />
      </div>
    </div>
  );
}

export function DownPaymentCalc() {
  const [homePrice, setHomePrice] = useState(400000);
  const [dpPct, setDpPct] = useState(20);
  const [saved, setSaved] = useState(20000);
  const [monthly, setMonthly] = useState(1000);

  const dpAmount = homePrice * dpPct / 100;
  const remaining = Math.max(0, dpAmount - saved);
  const months = monthly > 0 ? Math.ceil(remaining / monthly) : 0;
  const chartData = [];
  let bal = saved;
  for (let i = 0; i <= months && i <= 120; i++) {
    chartData.push({ month: i, savings: Math.min(bal, dpAmount) });
    bal += monthly;
  }

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <Input label="Home Price" value={homePrice} onChange={v => setHomePrice(+v)} prefix="$" />
          <Input label="Down Payment %" value={dpPct} onChange={v => setDpPct(+v)} suffix="%" />
          <Input label="Current Savings" value={saved} onChange={v => setSaved(+v)} prefix="$" />
          <Input label="Monthly Savings" value={monthly} onChange={v => setMonthly(+v)} prefix="$" />
        </div>
        <div className="result-box">
          <Result label="Down Payment Needed" value={fmt(dpAmount)} big />
          <Result label="Still Needed" value={fmt(remaining)} />
          <Result label="Months to Goal" value={`${months} months`} />
          <Result label="Years to Goal" value={`${(months / 12).toFixed(1)} years`} />
        </div>
      </div>
      {months > 0 && (
        <div className="mt-8">
          <h3 className="text-lg font-bold text-green-900 mb-4">Savings Timeline</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={chartData}>
              <XAxis dataKey="month" />
              <YAxis tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
              <Tooltip formatter={(v: number | undefined) => v !== undefined ? fmt(v) : ""} />
              <Area type="monotone" dataKey="savings" stroke="#CA8A04" fill="#FEF9C3" name="Savings" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

export function ExtraPaymentCalc() {
  const [loan, setLoan] = useState(300000);
  const [rate, setRate] = useState(6.5);
  const [years, setYears] = useState(30);
  const [extra, setExtra] = useState(200);

  const basePay = monthlyPayment(loan, rate, years);
  const r = rate / 100 / 12;
  // Calc with extra payments
  let balance = loan;
  let monthsWithExtra = 0;
  let totalWithExtra = 0;
  while (balance > 0.01 && monthsWithExtra < years * 12) {
    const interest = balance * r;
    const princ = Math.min(balance, basePay - interest + extra);
    balance -= princ;
    totalWithExtra += basePay + extra;
    monthsWithExtra++;
    if (balance <= 0) break;
  }
  const baseTotal = basePay * years * 12;
  const saved = baseTotal - totalWithExtra;
  const monthsSaved = years * 12 - monthsWithExtra;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Input label="Loan Balance" value={loan} onChange={v => setLoan(+v)} prefix="$" />
        <Input label="Interest Rate" value={rate} onChange={v => setRate(+v)} suffix="%" />
        <Input label="Loan Term (years)" value={years} onChange={v => setYears(+v)} />
        <Input label="Extra Monthly Payment" value={extra} onChange={v => setExtra(+v)} prefix="$" />
      </div>
      <div className="result-box">
        <Result label="Interest Saved" value={fmt(saved)} big />
        <Result label="Time Saved" value={`${Math.floor(monthsSaved / 12)} years, ${monthsSaved % 12} months`} />
        <Result label="New Payoff" value={`${Math.floor(monthsWithExtra / 12)} years, ${monthsWithExtra % 12} months`} />
        <Result label="Original Payment" value={fmt(basePay)} />
        <Result label="New Payment" value={fmt(basePay + extra)} />
      </div>
    </div>
  );
}

export function DebtToIncomeCalc() {
  const [income, setIncome] = useState(6000);
  const [mortgage, setMortgage] = useState(1500);
  const [car, setCar] = useState(400);
  const [student, setStudent] = useState(300);
  const [cc, setCc] = useState(200);
  const [other, setOther] = useState(0);

  const totalDebt = mortgage + car + student + cc + other;
  const dti = income > 0 ? (totalDebt / income) * 100 : 0;
  const frontEnd = income > 0 ? (mortgage / income) * 100 : 0;

  const getColor = (d: number) => d <= 36 ? 'text-green-700' : d <= 43 ? 'text-yellow-600' : 'text-red-600';
  const getLabel = (d: number) => d <= 36 ? '✅ Good — You qualify for most loans' : d <= 43 ? '⚠️ Fair — You may qualify for some loans' : '❌ High — You may have difficulty qualifying';

  

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Input label="Monthly Gross Income" value={income} onChange={v => setIncome(+v)} prefix="$" />
        <Input label="Mortgage/Rent" value={mortgage} onChange={v => setMortgage(+v)} prefix="$" />
        <Input label="Car Payment" value={car} onChange={v => setCar(+v)} prefix="$" />
        <Input label="Student Loans" value={student} onChange={v => setStudent(+v)} prefix="$" />
        <Input label="Credit Card Minimums" value={cc} onChange={v => setCc(+v)} prefix="$" />
        <Input label="Other Debt Payments" value={other} onChange={v => setOther(+v)} prefix="$" />
      </div>
      <div className="result-box">
        <div className="text-sm text-gray-600">Debt-to-Income Ratio</div>
        <div className={`text-4xl font-extrabold ${getColor(dti)}`}>{pct(dti)}</div>
        <p className={`mt-2 font-semibold ${getColor(dti)}`}>{getLabel(dti)}</p>
        <div className="mt-4">
          <Result label="Front-End DTI (Housing)" value={pct(frontEnd)} />
          <Result label="Total Monthly Debt" value={fmt(totalDebt)} />
          <Result label="Remaining Income" value={fmt(income - totalDebt)} />
        </div>
      </div>
    </div>
  );
}
