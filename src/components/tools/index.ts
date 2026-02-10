import type { ComponentType } from 'react';
import { MortgageCalc } from './LoanCalcs';
import { AutoLoanCalc } from './LoanCalcs';
import { StudentLoanCalc } from './LoanCalcs';
import { PersonalLoanCalc } from './LoanCalcs';
import { LoanComparisonCalc } from './LoanCalcs';
import { MortgageRefinanceCalc } from './LoanCalcs';
import { HomeAffordabilityCalc } from './LoanCalcs';
import { DownPaymentCalc } from './LoanCalcs';
import { ExtraPaymentCalc } from './LoanCalcs';
import { DebtToIncomeCalc } from './LoanCalcs';
import { CompoundInterestCalc } from './SavingsCalcs';
import { SavingsGoalCalc } from './SavingsCalcs';
import { InvestmentReturnCalc } from './SavingsCalcs';
import { RetirementCalc } from './SavingsCalcs';
import { FourOhOneKCalc } from './SavingsCalcs';
import { RothIRACalc } from './SavingsCalcs';
import { EmergencyFundCalc } from './SavingsCalcs';
import { CDCalc } from './SavingsCalcs';
import { RuleOf72Calc } from './SavingsCalcs';
import { DCACalc } from './SavingsCalcs';
import { BudgetPlannerCalc } from './BudgetCalcs';
import { NetWorthCalc } from './BudgetCalcs';
import { PaycheckCalc } from './BudgetCalcs';
import { HourlyToSalaryCalc } from './BudgetCalcs';
import { CostOfLivingCalc } from './BudgetCalcs';
import { TipCalc } from './BudgetCalcs';
import { InflationCalc } from './BudgetCalcs';
import { OpportunityCostCalc } from './BudgetCalcs';
import { SubscriptionTrackerCalc } from './BudgetCalcs';
import { SavingsRateCalc } from './BudgetCalcs';
import { CreditCardPayoffCalc } from './CreditCalcs';
import { DebtSnowballCalc } from './CreditCalcs';
import { DebtAvalancheCalc } from './CreditCalcs';
import { CreditCardInterestCalc } from './CreditCalcs';
import { BalanceTransferCalc } from './CreditCalcs';
import { CreditScoreSimCalc } from './CreditCalcs';
import { MinPaymentCalc } from './CreditCalcs';
import { CreditUtilCalc } from './CreditCalcs';
import { AnnualFeeCalc } from './CreditCalcs';
import { CashBackCalc } from './CreditCalcs';
import { IncomeTaxCalc } from './TaxCalcs';
import { CapitalGainsCalc } from './TaxCalcs';
import { SelfEmploymentCalc } from './TaxCalcs';
import { SalesTaxCalc } from './TaxCalcs';
import { TaxBracketCalc } from './TaxCalcs';
import { ProfitMarginCalc } from './TaxCalcs';
import { BreakEvenCalc } from './TaxCalcs';
import { InvoiceCalc } from './TaxCalcs';
import { CurrencyCalc } from './TaxCalcs';
import { StockReturnCalc } from './TaxCalcs';

export const calculatorComponents: Record<string, ComponentType> = {
  'mortgage-calculator': MortgageCalc,
  'auto-loan-calculator': AutoLoanCalc,
  'student-loan-calculator': StudentLoanCalc,
  'personal-loan-calculator': PersonalLoanCalc,
  'loan-comparison': LoanComparisonCalc,
  'mortgage-refinance': MortgageRefinanceCalc,
  'home-affordability': HomeAffordabilityCalc,
  'down-payment': DownPaymentCalc,
  'extra-payment': ExtraPaymentCalc,
  'debt-to-income': DebtToIncomeCalc,
  'compound-interest': CompoundInterestCalc,
  'savings-goal': SavingsGoalCalc,
  'investment-return': InvestmentReturnCalc,
  'retirement-calculator': RetirementCalc,
  '401k-calculator': FourOhOneKCalc,
  'roth-ira': RothIRACalc,
  'emergency-fund': EmergencyFundCalc,
  'cd-calculator': CDCalc,
  'rule-of-72': RuleOf72Calc,
  'dca-calculator': DCACalc,
  'budget-planner': BudgetPlannerCalc,
  'net-worth': NetWorthCalc,
  'paycheck-calculator': PaycheckCalc,
  'hourly-to-salary': HourlyToSalaryCalc,
  'cost-of-living': CostOfLivingCalc,
  'tip-calculator': TipCalc,
  'inflation-calculator': InflationCalc,
  'opportunity-cost': OpportunityCostCalc,
  'subscription-tracker': SubscriptionTrackerCalc,
  'savings-rate': SavingsRateCalc,
  'credit-card-payoff': CreditCardPayoffCalc,
  'debt-snowball': DebtSnowballCalc,
  'debt-avalanche': DebtAvalancheCalc,
  'credit-card-interest': CreditCardInterestCalc,
  'balance-transfer': BalanceTransferCalc,
  'credit-score-simulator': CreditScoreSimCalc,
  'minimum-payment': MinPaymentCalc,
  'credit-utilization': CreditUtilCalc,
  'annual-fee-breakeven': AnnualFeeCalc,
  'cash-back': CashBackCalc,
  'income-tax': IncomeTaxCalc,
  'capital-gains': CapitalGainsCalc,
  'self-employment-tax': SelfEmploymentCalc,
  'sales-tax': SalesTaxCalc,
  'tax-bracket': TaxBracketCalc,
  'profit-margin': ProfitMarginCalc,
  'break-even': BreakEvenCalc,
  'invoice-generator': InvoiceCalc,
  'currency-converter': CurrencyCalc,
  'stock-return': StockReturnCalc,
};
