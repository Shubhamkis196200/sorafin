import { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { fmt, pct } from '../../utils/finance';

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

export function CreditCardPayoffCalc() {
  const [balance, setBalance] = useState(8000);
  const [apr, setApr] = useState(21.99);
  const [payment, setPayment] = useState(250);

  const r = apr / 100 / 12;
  let bal = balance;
  let months = 0;
  let totalInterest = 0;
  const chartData: { month: number; balance: number }[] = [{ month: 0, balance: bal }];
  while (bal > 0 && months < 600) {
    const interest = bal * r;
    totalInterest += interest;
    bal = bal + interest - payment;
    months++;
    if (bal <= 0) { bal = 0; }
    if (months % 3 === 0 || bal <= 0) chartData.push({ month: months, balance: Math.round(bal) });
  }
  const canPayOff = payment > balance * r;

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <Input label="Credit Card Balance" value={balance} onChange={v => setBalance(+v)} prefix="$" />
          <Input label="APR" value={apr} onChange={v => setApr(+v)} suffix="%" />
          <Input label="Monthly Payment" value={payment} onChange={v => setPayment(+v)} prefix="$" />
        </div>
        <div className="result-box">
          {canPayOff ? (
            <>
              <Result label="Months to Pay Off" value={`${months} months`} big />
              <Result label="Total Interest Paid" value={fmt(totalInterest)} />
              <Result label="Total Paid" value={fmt(balance + totalInterest)} />
              <Result label="Payoff Date" value={`${Math.floor(months / 12)} years, ${months % 12} months`} />
            </>
          ) : (
            <p className="text-red-600 font-bold">⚠️ Payment too low to pay off balance. Minimum needed: {fmt(balance * r + 1)}/month</p>
          )}
        </div>
      </div>
      {canPayOff && (
        <div className="mt-8">
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={chartData}>
              <XAxis dataKey="month" />
              <YAxis tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
              <Tooltip formatter={(v: number | undefined) => v !== undefined ? fmt(v) : ""} />
              <Area type="monotone" dataKey="balance" stroke="#dc2626" fill="#fecaca" name="Balance" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

interface Debt { name: string; balance: number; rate: number; minPay: number; }

function calcSnowball(debts: Debt[], extraPay: number): { months: number; totalInterest: number; chartData: { month: number; total: number }[] } {
  const sorted = [...debts].sort((a, b) => a.balance - b.balance);
  const balances = sorted.map(d => d.balance);
  let months = 0;
  let totalInterest = 0;
  const chartData: { month: number; total: number }[] = [{ month: 0, total: balances.reduce((s, b) => s + b, 0) }];
  while (balances.some(b => b > 0) && months < 600) {
    let extra = extraPay;
    for (let i = 0; i < sorted.length; i++) {
      if (balances[i] <= 0) continue;
      const interest = balances[i] * sorted[i].rate / 100 / 12;
      totalInterest += interest;
      balances[i] += interest - sorted[i].minPay;
      if (balances[i] <= 0) { extra += -balances[i]; balances[i] = 0; }
    }
    for (let i = 0; i < sorted.length; i++) {
      if (balances[i] > 0 && extra > 0) {
        const apply = Math.min(extra, balances[i]);
        balances[i] -= apply;
        extra -= apply;
      }
    }
    months++;
    if (months % 3 === 0) chartData.push({ month: months, total: Math.round(balances.reduce((s, b) => s + b, 0)) });
  }
  chartData.push({ month: months, total: 0 });
  return { months, totalInterest, chartData };
}

function calcAvalanche(debts: Debt[], extraPay: number): { months: number; totalInterest: number; chartData: { month: number; total: number }[] } {
  const sorted = [...debts].sort((a, b) => b.rate - a.rate);
  const balances = sorted.map(d => d.balance);
  let months = 0;
  let totalInterest = 0;
  const chartData: { month: number; total: number }[] = [{ month: 0, total: balances.reduce((s, b) => s + b, 0) }];
  while (balances.some(b => b > 0) && months < 600) {
    let extra = extraPay;
    for (let i = 0; i < sorted.length; i++) {
      if (balances[i] <= 0) continue;
      const interest = balances[i] * sorted[i].rate / 100 / 12;
      totalInterest += interest;
      balances[i] += interest - sorted[i].minPay;
      if (balances[i] <= 0) { extra += -balances[i]; balances[i] = 0; }
    }
    for (let i = 0; i < sorted.length; i++) {
      if (balances[i] > 0 && extra > 0) {
        const apply = Math.min(extra, balances[i]);
        balances[i] -= apply;
        extra -= apply;
      }
    }
    months++;
    if (months % 3 === 0) chartData.push({ month: months, total: Math.round(balances.reduce((s, b) => s + b, 0)) });
  }
  chartData.push({ month: months, total: 0 });
  return { months, totalInterest, chartData };
}

function DebtPayoffUI({ method }: { method: 'snowball' | 'avalanche' }) {
  const [debts, setDebts] = useState<Debt[]>([
    { name: 'Credit Card', balance: 5000, rate: 22, minPay: 100 },
    { name: 'Car Loan', balance: 12000, rate: 6, minPay: 250 },
    { name: 'Student Loan', balance: 20000, rate: 5.5, minPay: 200 },
  ]);
  const [extra, setExtra] = useState(200);

  const result = method === 'snowball' ? calcSnowball(debts, extra) : calcAvalanche(debts, extra);
  const totalDebt = debts.reduce((s, d) => s + d.balance, 0);

  const updateDebt = (i: number, field: keyof Debt, val: string) => {
    const updated = [...debts];
    if (field === 'name') updated[i] = { ...updated[i], name: val };
    else updated[i] = { ...updated[i], [field]: parseFloat(val) || 0 };
    setDebts(updated);
  };

  return (
    <div>
      <div className="space-y-3 mb-4">
        {debts.map((d, i) => (
          <div key={i} className="grid grid-cols-5 gap-2 items-end">
            <div><label className="text-xs text-gray-500">Name</label><input value={d.name} onChange={e => updateDebt(i, 'name', e.target.value)} className="input-field text-sm" /></div>
            <div><label className="text-xs text-gray-500">Balance</label><input type="number" value={d.balance} onChange={e => updateDebt(i, 'balance', e.target.value)} className="input-field text-sm" /></div>
            <div><label className="text-xs text-gray-500">Rate %</label><input type="number" value={d.rate} onChange={e => updateDebt(i, 'rate', e.target.value)} className="input-field text-sm" /></div>
            <div><label className="text-xs text-gray-500">Min Pay</label><input type="number" value={d.minPay} onChange={e => updateDebt(i, 'minPay', e.target.value)} className="input-field text-sm" /></div>
            <button onClick={() => setDebts(debts.filter((_, idx) => idx !== i))} className="text-red-500 font-bold pb-2">×</button>
          </div>
        ))}
        <button onClick={() => setDebts([...debts, { name: '', balance: 0, rate: 0, minPay: 0 }])} className="btn-primary rounded-lg text-sm">+ Add Debt</button>
      </div>
      <Input label="Extra Monthly Payment" value={extra} onChange={v => setExtra(+v)} prefix="$" />
      <div className="result-box mt-4">
        <Result label="Debt-Free In" value={`${result.months} months (${(result.months / 12).toFixed(1)} years)`} big />
        <Result label="Total Interest Paid" value={fmt(result.totalInterest)} />
        <Result label="Total Debt" value={fmt(totalDebt)} />
        <Result label="Total Paid" value={fmt(totalDebt + result.totalInterest)} />
      </div>
      <div className="mt-8">
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={result.chartData}>
            <XAxis dataKey="month" />
            <YAxis tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
            <Tooltip formatter={(v: number | undefined) => v !== undefined ? fmt(v) : ""} />
            <Area type="monotone" dataKey="total" stroke="#dc2626" fill="#fecaca" name="Total Debt" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function DebtSnowballCalc() { return <DebtPayoffUI method="snowball" />; }
export function DebtAvalancheCalc() { return <DebtPayoffUI method="avalanche" />; }

export function CreditCardInterestCalc() {
  const [balance, setBalance] = useState(5000);
  const [apr, setApr] = useState(21.99);

  const monthlyInterest = balance * (apr / 100 / 12);
  const annualInterest = balance * (apr / 100);
  const dailyInterest = balance * (apr / 100 / 365);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Input label="Balance" value={balance} onChange={v => setBalance(+v)} prefix="$" />
        <Input label="APR" value={apr} onChange={v => setApr(+v)} suffix="%" />
      </div>
      <div className="result-box">
        <Result label="Monthly Interest" value={fmt(monthlyInterest)} big />
        <Result label="Annual Interest" value={fmt(annualInterest)} />
        <Result label="Daily Interest" value={fmt(dailyInterest)} />
        <Result label="Daily Rate" value={pct(apr / 365)} />
      </div>
    </div>
  );
}

export function BalanceTransferCalc() {
  const [balance, setBalance] = useState(8000);
  const [currentApr, setCurrentApr] = useState(22);
  const [transferFee, setTransferFee] = useState(3);
  const [promoMonths, setPromoMonths] = useState(15);
  const [payment, setPayment] = useState(550);

  const fee = balance * transferFee / 100;
  const r = currentApr / 100 / 12;
  // Interest if staying
  let stayBal = balance;
  let stayInterest = 0;
  let stayMonths = 0;
  while (stayBal > 0 && stayMonths < 600) {
    const int = stayBal * r;
    stayInterest += int;
    stayBal = Math.max(0, stayBal + int - payment);
    stayMonths++;
  }
  // With transfer
  const transferMonths = Math.ceil(balance / payment);
  const savings = stayInterest - fee;

  

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Input label="Balance to Transfer" value={balance} onChange={v => setBalance(+v)} prefix="$" />
        <Input label="Current APR" value={currentApr} onChange={v => setCurrentApr(+v)} suffix="%" />
        <Input label="Transfer Fee" value={transferFee} onChange={v => setTransferFee(+v)} suffix="%" />
        <Input label="0% Promo Period" value={promoMonths} onChange={v => setPromoMonths(+v)} suffix="months" />
        <Input label="Monthly Payment" value={payment} onChange={v => setPayment(+v)} prefix="$" />
      </div>
      <div className="result-box">
        <Result label="Transfer Fee" value={fmt(fee)} />
        <Result label="Interest Without Transfer" value={fmt(stayInterest)} />
        <Result label="Net Savings" value={fmt(savings)} big />
        <Result label="Months to Pay Off (0% APR)" value={`${transferMonths}`} />
        {savings > 0
          ? <p className="text-green-700 font-bold mt-2">✅ Transfer saves you {fmt(savings)}!</p>
          : <p className="text-red-600 font-bold mt-2">⚠️ Transfer may not be worth it</p>}
        {transferMonths > promoMonths && <p className="text-yellow-600 text-sm mt-1">⚠️ Won't pay off during promo period</p>}
      </div>
    </div>
  );
}

export function CreditScoreSimCalc() {
  const [score, setScore] = useState(680);

  const actions = [
    { name: 'Pay all bills on time for 6 months', impact: [+20, +40] },
    { name: 'Reduce credit utilization below 10%', impact: [+20, +50] },
    { name: 'Pay off a collection account', impact: [+10, +30] },
    { name: 'Open a new credit card', impact: [-5, -15] },
    { name: 'Miss a payment (30 days late)', impact: [-60, -110] },
    { name: 'Max out a credit card', impact: [-25, -45] },
    { name: 'Close oldest credit card', impact: [-10, -20] },
    { name: 'Become authorized user (good account)', impact: [+15, +30] },
    { name: 'Hard inquiry (loan application)', impact: [-5, -10] },
    { name: 'Dispute and remove error', impact: [+10, +40] },
  ];

  return (
    <div>
      <Input label="Current Credit Score" value={score} onChange={v => setScore(+v)} />
      <div className="mt-4">
        <h3 className="font-bold text-green-900 mb-3">Estimated Score Impact</h3>
        <div className="space-y-2">
          {actions.map((a, i) => (
            <div key={i} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-sm">{a.name}</span>
              <span className={`font-bold text-sm ${a.impact[0] >= 0 ? 'text-green-700' : 'text-red-600'}`}>
                {a.impact[0] >= 0 ? '+' : ''}{a.impact[0]} to {a.impact[0] >= 0 ? '+' : ''}{a.impact[1]} pts → {score + a.impact[0]}-{score + a.impact[1]}
              </span>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-4">* Estimates only. Actual impact depends on your full credit profile.</p>
      </div>
    </div>
  );
}

export function MinPaymentCalc() {
  const [balance, setBalance] = useState(10000);
  const [apr, setApr] = useState(21.99);
  const [minPct, setMinPct] = useState(2);

  const r = apr / 100 / 12;
  let bal = balance;
  let months = 0;
  let totalInterest = 0;
  let totalPaid = 0;
  while (bal > 0 && months < 1200) {
    const minPay = Math.max(bal * minPct / 100, 25);
    const interest = bal * r;
    totalInterest += interest;
    const payment = Math.min(minPay, bal + interest);
    bal = bal + interest - payment;
    totalPaid += payment;
    months++;
    if (bal < 0.01) bal = 0;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Input label="Credit Card Balance" value={balance} onChange={v => setBalance(+v)} prefix="$" />
        <Input label="APR" value={apr} onChange={v => setApr(+v)} suffix="%" />
        <Input label="Minimum Payment %" value={minPct} onChange={v => setMinPct(+v)} suffix="%" />
      </div>
      <div className="result-box">
        <Result label="Time to Pay Off" value={`${Math.floor(months / 12)} years, ${months % 12} months`} big />
        <Result label="Total Interest" value={fmt(totalInterest)} />
        <Result label="Total Paid" value={fmt(totalPaid)} />
        <Result label="Interest as % of Balance" value={pct(totalInterest / balance * 100)} />
        <p className="text-red-600 text-sm font-semibold mt-2">
          ⚠️ You'd pay {fmt(totalInterest)} in interest — {pct(totalInterest / balance * 100)} of your original balance!
        </p>
      </div>
    </div>
  );
}

export function CreditUtilCalc() {
  const [cards, setCards] = useState([
    { name: 'Card 1', balance: 1500, limit: 5000 },
    { name: 'Card 2', balance: 800, limit: 10000 },
    { name: 'Card 3', balance: 200, limit: 3000 },
  ]);

  const totalBalance = cards.reduce((s, c) => s + c.balance, 0);
  const totalLimit = cards.reduce((s, c) => s + c.limit, 0);
  const overallUtil = totalLimit > 0 ? (totalBalance / totalLimit) * 100 : 0;

  const getColor = (u: number) => u <= 10 ? 'text-green-700' : u <= 30 ? 'text-yellow-600' : 'text-red-600';

  return (
    <div>
      <div className="space-y-3 mb-4">
        {cards.map((c, i) => (
          <div key={i} className="grid grid-cols-4 gap-2 items-end">
            <div><label className="text-xs text-gray-500">Card</label><input value={c.name} onChange={e => { const u = [...cards]; u[i] = { ...u[i], name: e.target.value }; setCards(u); }} className="input-field text-sm" /></div>
            <div><label className="text-xs text-gray-500">Balance</label><input type="number" value={c.balance} onChange={e => { const u = [...cards]; u[i] = { ...u[i], balance: +e.target.value }; setCards(u); }} className="input-field text-sm" /></div>
            <div><label className="text-xs text-gray-500">Limit</label><input type="number" value={c.limit} onChange={e => { const u = [...cards]; u[i] = { ...u[i], limit: +e.target.value }; setCards(u); }} className="input-field text-sm" /></div>
            <div className={`font-bold text-sm pb-2 ${getColor(c.limit > 0 ? c.balance / c.limit * 100 : 0)}`}>{c.limit > 0 ? pct(c.balance / c.limit * 100) : '0%'}</div>
          </div>
        ))}
        <button onClick={() => setCards([...cards, { name: `Card ${cards.length + 1}`, balance: 0, limit: 0 }])} className="btn-primary rounded-lg text-sm">+ Add Card</button>
      </div>
      <div className="result-box">
        <div className="text-sm text-gray-600">Overall Credit Utilization</div>
        <div className={`text-4xl font-extrabold ${getColor(overallUtil)}`}>{pct(overallUtil)}</div>
        <p className="mt-2 text-sm">{overallUtil <= 10 ? '✅ Excellent — optimal for credit score' : overallUtil <= 30 ? '⚠️ Good — try to get below 10%' : '❌ High — this is hurting your credit score'}</p>
        <Result label="Total Balance" value={fmt(totalBalance)} />
        <Result label="Total Credit Limit" value={fmt(totalLimit)} />
      </div>
    </div>
  );
}

export function AnnualFeeCalc() {
  const [fee, setFee] = useState(95);
  const [rewardRate, setRewardRate] = useState(2);
  const [otherPerks, setOtherPerks] = useState(0);

  const breakEven = rewardRate > 0 ? (fee - otherPerks) / (rewardRate / 100) : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <Input label="Annual Fee" value={fee} onChange={v => setFee(+v)} prefix="$" />
        <Input label="Reward Rate" value={rewardRate} onChange={v => setRewardRate(+v)} suffix="%" />
        <Input label="Value of Other Perks" value={otherPerks} onChange={v => setOtherPerks(+v)} prefix="$" />
      </div>
      <div className="result-box">
        <Result label="Annual Spend to Break Even" value={fmt(Math.max(0, breakEven))} big />
        <Result label="Monthly Spend Needed" value={fmt(Math.max(0, breakEven / 12))} />
        <Result label="Net Fee After Perks" value={fmt(Math.max(0, fee - otherPerks))} />
      </div>
    </div>
  );
}

export function CashBackCalc() {
  const [groceries, setGroceries] = useState(500);
  const [gas, setGas] = useState(150);
  const [dining, setDining] = useState(300);
  const [other, setOther] = useState(1000);
  const [grocRate, setGrocRate] = useState(3);
  const [gasRate, setGasRate] = useState(3);
  const [dineRate, setDineRate] = useState(3);
  const [otherRate, setOtherRate] = useState(1);

  const monthlyRewards = (groceries * grocRate + gas * gasRate + dining * dineRate + other * otherRate) / 100;
  const annual = monthlyRewards * 12;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <h3 className="font-bold text-green-900 mb-2">Monthly Spending</h3>
        <Input label="Groceries" value={groceries} onChange={v => setGroceries(+v)} prefix="$" />
        <Input label="Gas" value={gas} onChange={v => setGas(+v)} prefix="$" />
        <Input label="Dining" value={dining} onChange={v => setDining(+v)} prefix="$" />
        <Input label="Everything Else" value={other} onChange={v => setOther(+v)} prefix="$" />
        <h3 className="font-bold text-green-900 mt-4 mb-2">Cash Back Rates</h3>
        <Input label="Groceries Rate" value={grocRate} onChange={v => setGrocRate(+v)} suffix="%" />
        <Input label="Gas Rate" value={gasRate} onChange={v => setGasRate(+v)} suffix="%" />
        <Input label="Dining Rate" value={dineRate} onChange={v => setDineRate(+v)} suffix="%" />
        <Input label="Other Rate" value={otherRate} onChange={v => setOtherRate(+v)} suffix="%" />
      </div>
      <div className="result-box">
        <Result label="Monthly Cash Back" value={fmt(monthlyRewards)} big />
        <Result label="Annual Cash Back" value={fmt(annual)} />
        <Result label="5-Year Earnings" value={fmt(annual * 5)} />
        <Result label="Effective Overall Rate" value={pct(monthlyRewards / (groceries + gas + dining + other) * 100)} />
      </div>
    </div>
  );
}
