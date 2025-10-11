"use client";

import { useState, useMemo } from "react";

/**
 * Mortgage calculator page (JSX + Tailwind)
 * Drop this into app/calculator/page.jsx (Next.js App Router).
 */

function formatCurrency(num) {
  if (!isFinite(num)) return "$0";
  return num.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

// Monthly mortgage payment formula
// P = loan principal, r = monthly interest rate (decimal), n = total months
function monthlyPayment(principal, annualRatePct, termYears) {
  const r = annualRatePct / 100 / 12;
  const n = termYears * 12;
  if (r === 0) return principal / n;
  const numerator = principal * r * Math.pow(1 + r, n);
  const denominator = Math.pow(1 + r, n) - 1;
  return numerator / denominator;
}

// Build a small amortization schedule (first N months)
function buildAmortization(principal, annualRatePct, termYears, monthsToShow = 12) {
  const r = annualRatePct / 100 / 12;
  const n = termYears * 12;
  const m = monthlyPayment(principal, annualRatePct, termYears);
  let balance = principal;
  const rows = [];
  for (let i = 1; i <= Math.min(monthsToShow, n); i++) {
    const interest = balance * r;
    const principalPaid = m - interest;
    balance = Math.max(0, balance - principalPaid);
    rows.push({
      month: i,
      payment: round2(m),
      principalPaid: round2(principalPaid),
      interest: round2(interest),
      balance: round2(balance),
    });
  }
  return rows;
}

export default function MortgageCalculatorPage() {
  // Basic inputs
  const [homeValue, setHomeValue] = useState(300000);
  const [loanAmount, setLoanAmount] = useState(90000);
  const [interestRate, setInterestRate] = useState(6.5); // annual %
  const [termYears, setTermYears] = useState(30);
  const [zip, setZip] = useState("421005");
  const [taxesAnnual, setTaxesAnnual] = useState(0);
  const [insuranceAnnual, setInsuranceAnnual] = useState(0);
  const [hoaMonthly, setHoaMonthly] = useState(0);
  const [cashOutAmount, setCashOutAmount] = useState(0);
  const [ficoLow, setFicoLow] = useState(760);
  const [ficoHigh, setFicoHigh] = useState(850);
  const [firstTimeBuyer, setFirstTimeBuyer] = useState(true);
  const [propertyType, setPropertyType] = useState("Single Family");
  const [propertyUsage, setPropertyUsage] = useState("Primary Residence");
  const [existingMortgageBalance, setExistingMortgageBalance] = useState(160000);
  const [showAmortization, setShowAmortization] = useState(false);

  // Derived values
  const annualEscrow = Number(taxesAnnual) + Number(insuranceAnnual);
  const monthlyTaxesInsurance = annualEscrow / 12;
  const principalPlusInterest = useMemo(() => {
    const m = monthlyPayment(Number(loanAmount), Number(interestRate), Number(termYears));
    return m;
  }, [loanAmount, interestRate, termYears]);

  const monthlyTotal = useMemo(() => {
    return Number(principalPlusInterest) + Number(monthlyTaxesInsurance) + Number(hoaMonthly);
  }, [principalPlusInterest, monthlyTaxesInsurance, hoaMonthly]);

  const amortRows = useMemo(() => {
    return buildAmortization(Number(loanAmount), Number(interestRate), Number(termYears), 12);
  }, [loanAmount, interestRate, termYears]);

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Mortgage Calculator</h1>
            <p className="text-sm text-slate-600 mt-1">
              Estimate monthly payments and see a quick breakdown — inspired by Better.com's calculator.
            </p>
          </div>
          <div className="flex gap-3 items-center">
            <div className="text-right">
              <p className="text-sm text-slate-500">Estimated Monthly Payment</p>
              <p className="text-2xl font-semibold text-slate-800">{formatCurrency(Math.round(monthlyTotal))}</p>
            </div>
            <button
              onClick={() => setShowAmortization((s) => !s)}
              className="px-3 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
            >
              {showAmortization ? "Hide" : "Show"} Amortization
            </button>
          </div>
        </header>

        {/* Layout grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Inputs */}
          <section className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-lg font-medium mb-4">Loan Details</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col">
                <span className="text-sm text-slate-600">Home Value</span>
                <input
                  type="number"
                  value={homeValue}
                  onChange={(e) => {
                    const v = Number(e.target.value || 0);
                    setHomeValue(v);
                    // Keep loan amount <= home value
                    if (loanAmount > v) setLoanAmount(v);
                  }}
                  className="mt-1 p-2 border rounded-md"
                />
              </label>

              <label className="flex flex-col">
                <span className="text-sm text-slate-600">Loan Amount</span>
                <input
                  type="number"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value || 0))}
                  className="mt-1 p-2 border rounded-md"
                />
              </label>

              <label className="flex flex-col">
                <span className="text-sm text-slate-600">Interest Rate (annual %)</span>
                <div className="flex items-center gap-3 mt-1">
                  <input
                    type="range"
                    min="0"
                    max="10"
                    step="0.01"
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="w-20 text-right">{interestRate}%</div>
                </div>
                <input
                  type="number"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value || 0))}
                  className="mt-2 p-2 border rounded-md w-32"
                />
              </label>

              <label className="flex flex-col">
                <span className="text-sm text-slate-600">Term (years)</span>
                <select
                  value={termYears}
                  onChange={(e) => setTermYears(Number(e.target.value))}
                  className="mt-1 p-2 border rounded-md"
                >
                  <option value={10}>10</option>
                  <option value={15}>15</option>
                  <option value={20}>20</option>
                  <option value={30}>30</option>
                </select>
              </label>

              <label className="flex flex-col">
                <span className="text-sm text-slate-600">ZIP Code</span>
                <input
                  type="text"
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  className="mt-1 p-2 border rounded-md"
                />
              </label>

              <label className="flex flex-col">
                <span className="text-sm text-slate-600">Cash Out Amount</span>
                <input
                  type="number"
                  value={cashOutAmount}
                  onChange={(e) => setCashOutAmount(Number(e.target.value || 0))}
                  className="mt-1 p-2 border rounded-md"
                />
              </label>
            </div>

            <hr className="my-5" />

            <h3 className="text-md font-medium mb-3">Escrow & Fees</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="flex flex-col">
                <span className="text-sm text-slate-600">Annual Property Taxes</span>
                <input
                  type="number"
                  value={taxesAnnual}
                  onChange={(e) => setTaxesAnnual(Number(e.target.value || 0))}
                  className="mt-1 p-2 border rounded-md"
                />
              </label>

              <label className="flex flex-col">
                <span className="text-sm text-slate-600">Annual Home Insurance</span>
                <input
                  type="number"
                  value={insuranceAnnual}
                  onChange={(e) => setInsuranceAnnual(Number(e.target.value || 0))}
                  className="mt-1 p-2 border rounded-md"
                />
              </label>

              <label className="flex flex-col">
                <span className="text-sm text-slate-600">HOA / Condo Fee (monthly)</span>
                <input
                  type="number"
                  value={hoaMonthly}
                  onChange={(e) => setHoaMonthly(Number(e.target.value || 0))}
                  className="mt-1 p-2 border rounded-md"
                />
              </label>
            </div>

            <hr className="my-5" />

            <h3 className="text-md font-medium mb-3">Borrower & Property</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col">
                <span className="text-sm text-slate-600">FICO Range (low)</span>
                <input
                  type="number"
                  value={ficoLow}
                  onChange={(e) => setFicoLow(Number(e.target.value || 0))}
                  className="mt-1 p-2 border rounded-md"
                />
              </label>
              <label className="flex flex-col">
                <span className="text-sm text-slate-600">FICO Range (high)</span>
                <input
                  type="number"
                  value={ficoHigh}
                  onChange={(e) => setFicoHigh(Number(e.target.value || 0))}
                  className="mt-1 p-2 border rounded-md"
                />
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={firstTimeBuyer}
                  onChange={(e) => setFirstTimeBuyer(e.target.checked)}
                />
                <span className="text-sm text-slate-600">First-time home buyer</span>
              </label>

              <label className="flex flex-col">
                <span className="text-sm text-slate-600">Property Type</span>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="mt-1 p-2 border rounded-md"
                >
                  <option>Single Family</option>
                  <option>Condo</option>
                  <option>Townhouse</option>
                  <option>Multi-Family</option>
                </select>
              </label>

              <label className="flex flex-col">
                <span className="text-sm text-slate-600">Property Usage</span>
                <select
                  value={propertyUsage}
                  onChange={(e) => setPropertyUsage(e.target.value)}
                  className="mt-1 p-2 border rounded-md"
                >
                  <option>Primary Residence</option>
                  <option>Secondary Residence</option>
                  <option>Investment</option>
                </select>
              </label>

              <label className="flex flex-col">
                <span className="text-sm text-slate-600">Existing Mortgage Balance</span>
                <input
                  type="number"
                  value={existingMortgageBalance}
                  onChange={(e) => setExistingMortgageBalance(Number(e.target.value || 0))}
                  className="mt-1 p-2 border rounded-md"
                />
              </label>
            </div>
          </section>

          {/* Right: Summary card */}
          <aside className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-lg font-medium mb-4">Payment Summary</h2>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-slate-600">Principal & Interest</span>
                <strong>{formatCurrency(Math.round(principalPlusInterest))}/mo</strong>
              </div>

              <div className="flex justify-between">
                <span className="text-sm text-slate-600">Taxes & Insurance (est.)</span>
                <strong>{formatCurrency(Math.round(monthlyTaxesInsurance))}/mo</strong>
              </div>

              <div className="flex justify-between">
                <span className="text-sm text-slate-600">HOA</span>
                <strong>{formatCurrency(Math.round(Number(hoaMonthly)))}/mo</strong>
              </div>

              <hr />

              <div className="flex justify-between">
                <span className="text-sm text-slate-600">Total Estimated Payment</span>
                <strong className="text-lg">{formatCurrency(Math.round(monthlyTotal))}/mo</strong>
              </div>
            </div>

            <hr className="my-4" />

            <div>
              <p className="text-sm text-slate-600">Loan to Value (LTV)</p>
              <p className="font-medium">{homeValue ? Math.round((loanAmount / homeValue) * 100) : 0}%</p>
            </div>

            <div className="mt-4">
              <p className="text-sm text-slate-600">Estimated APR</p>
              <p className="font-medium">{interestRate}%</p>
            </div>

            <div className="mt-5">
              <button
                onClick={() => alert("Pretend prequalification flow starts...")}
                className="w-full px-4 py-2 rounded-md bg-green-600 text-white hover:bg-green-700"
              >
                Start Prequalification
              </button>
            </div>
          </aside>
        </div>

        {/* Amortization */}
        {showAmortization && (
          <section className="mt-8 bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-medium mb-3">Amortization (first 12 months)</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full text-left">
                <thead>
                  <tr>
                    <th className="py-2 px-3 text-sm text-slate-600">Month</th>
                    <th className="py-2 px-3 text-sm text-slate-600">Payment</th>
                    <th className="py-2 px-3 text-sm text-slate-600">Principal</th>
                    <th className="py-2 px-3 text-sm text-slate-600">Interest</th>
                    <th className="py-2 px-3 text-sm text-slate-600">Remaining Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {amortRows.map((r) => (
                    <tr key={r.month} className="border-t">
                      <td className="py-2 px-3 text-sm">{r.month}</td>
                      <td className="py-2 px-3 text-sm">{formatCurrency(r.payment)}</td>
                      <td className="py-2 px-3 text-sm">{formatCurrency(r.principalPaid)}</td>
                      <td className="py-2 px-3 text-sm">{formatCurrency(r.interest)}</td>
                      <td className="py-2 px-3 text-sm">{formatCurrency(r.balance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
