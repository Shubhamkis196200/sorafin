export interface Tool {
  slug: string;
  name: string;
  description: string;
  category: string;
  icon: string;
}

export const categories = [
  { id: 'loan', name: 'Loan & Mortgage', icon: '🏠', color: '#166534' },
  { id: 'savings', name: 'Savings & Investment', icon: '📈', color: '#0369a1' },
  { id: 'budget', name: 'Budget & Spending', icon: '💰', color: '#CA8A04' },
  { id: 'credit', name: 'Credit & Debt', icon: '💳', color: '#dc2626' },
  { id: 'tax', name: 'Tax & Business', icon: '🏢', color: '#7c3aed' },
];

export const tools: Tool[] = [
  // Loan & Mortgage
  { slug: 'mortgage-calculator', name: 'Mortgage Calculator', description: 'Calculate monthly mortgage payments with full amortization schedule', category: 'loan', icon: '🏠' },
  { slug: 'auto-loan-calculator', name: 'Auto Loan Calculator', description: 'Calculate your monthly car payment and total interest', category: 'loan', icon: '🚗' },
  { slug: 'student-loan-calculator', name: 'Student Loan Calculator', description: 'Plan your student loan payoff timeline', category: 'loan', icon: '🎓' },
  { slug: 'personal-loan-calculator', name: 'Personal Loan Calculator', description: 'Compare personal loan costs and payments', category: 'loan', icon: '💵' },
  { slug: 'loan-comparison', name: 'Loan Comparison Tool', description: 'Compare two loans side by side', category: 'loan', icon: '⚖️' },
  { slug: 'mortgage-refinance', name: 'Mortgage Refinance Calculator', description: 'See if refinancing saves you money', category: 'loan', icon: '🔄' },
  { slug: 'home-affordability', name: 'Home Affordability Calculator', description: 'How much house can you afford?', category: 'loan', icon: '🏡' },
  { slug: 'down-payment', name: 'Down Payment Calculator', description: 'Plan your home down payment savings', category: 'loan', icon: '🏦' },
  { slug: 'extra-payment', name: 'Extra Payment Calculator', description: 'See how extra payments save time and interest', category: 'loan', icon: '⚡' },
  { slug: 'debt-to-income', name: 'Debt-to-Income Calculator', description: 'Calculate your DTI ratio for loan qualification', category: 'loan', icon: '📊' },
  // Savings & Investment
  { slug: 'compound-interest', name: 'Compound Interest Calculator', description: 'See the power of compound interest over time', category: 'savings', icon: '📈' },
  { slug: 'savings-goal', name: 'Savings Goal Calculator', description: 'How much to save monthly to reach your goal', category: 'savings', icon: '🎯' },
  { slug: 'investment-return', name: 'Investment Return Calculator', description: 'Project investment growth with contributions', category: 'savings', icon: '💹' },
  { slug: 'retirement-calculator', name: 'Retirement Calculator', description: 'Are you on track for retirement?', category: 'savings', icon: '🏖️' },
  { slug: '401k-calculator', name: '401(k) Calculator', description: 'Maximize your 401(k) with employer match', category: 'savings', icon: '🏢' },
  { slug: 'roth-ira', name: 'Roth IRA Calculator', description: 'Project tax-free retirement growth', category: 'savings', icon: '🌟' },
  { slug: 'emergency-fund', name: 'Emergency Fund Calculator', description: 'How much emergency savings do you need?', category: 'savings', icon: '🛡️' },
  { slug: 'cd-calculator', name: 'CD Calculator', description: 'Calculate certificate of deposit returns', category: 'savings', icon: '🔒' },
  { slug: 'rule-of-72', name: 'Rule of 72 Calculator', description: 'How long to double your investment?', category: 'savings', icon: '✖️' },
  { slug: 'dca-calculator', name: 'Dollar Cost Averaging Calculator', description: 'Compare DCA vs lump sum investing', category: 'savings', icon: '📅' },
  // Budget & Spending
  { slug: 'budget-planner', name: 'Budget Planner', description: 'Create a 50/30/20 budget plan', category: 'budget', icon: '📋' },
  { slug: 'net-worth', name: 'Net Worth Calculator', description: 'Track your total net worth', category: 'budget', icon: '💎' },
  { slug: 'paycheck-calculator', name: 'Paycheck Calculator', description: 'Calculate your take-home pay', category: 'budget', icon: '💰' },
  { slug: 'hourly-to-salary', name: 'Hourly to Salary Converter', description: 'Convert between hourly and salary pay', category: 'budget', icon: '⏰' },
  { slug: 'cost-of-living', name: 'Cost of Living Comparison', description: 'Compare costs between cities', category: 'budget', icon: '🌆' },
  { slug: 'tip-calculator', name: 'Tip Calculator', description: 'Calculate tips and split bills', category: 'budget', icon: '🍽️' },
  { slug: 'inflation-calculator', name: 'Inflation Calculator', description: 'See how inflation erodes purchasing power', category: 'budget', icon: '📉' },
  { slug: 'opportunity-cost', name: 'Opportunity Cost Calculator', description: 'Compare two financial options', category: 'budget', icon: '🔀' },
  { slug: 'subscription-tracker', name: 'Subscription Tracker', description: 'Track and total your subscriptions', category: 'budget', icon: '📱' },
  { slug: 'savings-rate', name: 'Savings Rate Calculator', description: 'Calculate your savings rate percentage', category: 'budget', icon: '🐷' },
  // Credit & Debt
  { slug: 'credit-card-payoff', name: 'Credit Card Payoff Calculator', description: 'Plan your credit card payoff timeline', category: 'credit', icon: '💳' },
  { slug: 'debt-snowball', name: 'Debt Snowball Calculator', description: 'Pay off debts smallest-first', category: 'credit', icon: '⛄' },
  { slug: 'debt-avalanche', name: 'Debt Avalanche Calculator', description: 'Pay off debts highest-rate-first', category: 'credit', icon: '🏔️' },
  { slug: 'credit-card-interest', name: 'Credit Card Interest Calculator', description: 'See how much interest you pay', category: 'credit', icon: '💲' },
  { slug: 'balance-transfer', name: 'Balance Transfer Calculator', description: 'Should you transfer your balance?', category: 'credit', icon: '🔄' },
  { slug: 'credit-score-simulator', name: 'Credit Score Simulator', description: 'See how actions affect your score', category: 'credit', icon: '📊' },
  { slug: 'minimum-payment', name: 'Minimum Payment Calculator', description: 'The real cost of minimum payments', category: 'credit', icon: '⚠️' },
  { slug: 'credit-utilization', name: 'Credit Utilization Calculator', description: 'Calculate your credit utilization ratio', category: 'credit', icon: '📏' },
  { slug: 'annual-fee-breakeven', name: 'Annual Fee Break-Even Calculator', description: 'Is your annual fee credit card worth it?', category: 'credit', icon: '🎫' },
  { slug: 'cash-back', name: 'Cash Back Calculator', description: 'Calculate your credit card rewards', category: 'credit', icon: '💸' },
  // Tax & Business
  { slug: 'income-tax', name: 'Income Tax Estimator', description: 'Estimate your federal income tax', category: 'tax', icon: '🏛️' },
  { slug: 'capital-gains', name: 'Capital Gains Tax Calculator', description: 'Calculate tax on investment gains', category: 'tax', icon: '📈' },
  { slug: 'self-employment-tax', name: 'Self-Employment Tax Calculator', description: 'Calculate SE tax and federal tax', category: 'tax', icon: '🧑‍💼' },
  { slug: 'sales-tax', name: 'Sales Tax Calculator', description: 'Calculate sales tax by state', category: 'tax', icon: '🧾' },
  { slug: 'tax-bracket', name: 'Tax Bracket Calculator', description: 'Find your marginal and effective tax rate', category: 'tax', icon: '📊' },
  { slug: 'profit-margin', name: 'Business Profit Margin Calculator', description: 'Calculate gross, operating, and net margins', category: 'tax', icon: '📈' },
  { slug: 'break-even', name: 'Break-Even Calculator', description: 'Find your break-even point', category: 'tax', icon: '⚖️' },
  { slug: 'invoice-generator', name: 'Invoice Generator', description: 'Create professional invoices', category: 'tax', icon: '📄' },
  { slug: 'currency-converter', name: 'Currency Converter', description: 'Convert between 20 currencies', category: 'tax', icon: '💱' },
  { slug: 'stock-return', name: 'Stock Return Calculator', description: 'Calculate total and annualized returns', category: 'tax', icon: '📊' },
];

export function getToolsByCategory(cat: string): Tool[] {
  return tools.filter(t => t.category === cat);
}

export function getTool(slug: string): Tool | undefined {
  return tools.find(t => t.slug === slug);
}
