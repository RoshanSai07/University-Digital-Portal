import React, { useState } from "react";
import ActionOverlay from "../../../components/ui/ActionOverlay";

const Payroll = () => {
  const payrollHistory = [
    {
      month: "March 2026",
      net: 142500,
      gross: 155480,
      deductions: 12980,
      status: "Disbursed",
      id: "PS-2026-03",
      paidOn: "2026-03-30",
      bankRef: "UTI78261011",
    },
    {
      month: "February 2026",
      net: 142500,
      gross: 155480,
      deductions: 12980,
      status: "Disbursed",
      id: "PS-2026-02",
      paidOn: "2026-02-28",
      bankRef: "UTI78251033",
    },
    {
      month: "January 2026",
      net: 145200,
      gross: 157980,
      deductions: 12780,
      status: "Disbursed",
      id: "PS-2026-01",
      paidOn: "2026-01-30",
      bankRef: "UTI78241007",
    },
  ];

  const earnings = [
    { label: "Basic Salary", value: 85000 },
    { label: "Academic Grade Pay", value: 9000 },
    { label: "Dearness Allowance", value: 39480 },
    { label: "House Rent Allowance", value: 17000 },
    { label: "Performance Bonus", value: 5000 },
  ];

  const deductions = [
    { label: "Provident Fund", value: 9800 },
    { label: "Professional Tax", value: 2500 },
    { label: "Health Insurance", value: 680 },
  ];

  const [showForm16, setShowForm16] = useState(false);
  const [selectedSlip, setSelectedSlip] = useState(null);

  const gross = earnings.reduce((sum, item) => sum + item.value, 0);
  const totalDeductions = deductions.reduce((sum, item) => sum + item.value, 0);
  const totals = {
    gross,
    totalDeductions,
    net: gross - totalDeductions,
  };

  const latestSlip = payrollHistory[0];

  return (
    <>
      <div className="space-y-8 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex justify-between items-end gap-5 flex-wrap">
          <div>
            <h1 className="text-brand-navy font-serif text-[42px] font-semibold leading-tight">
              Payroll and Remuneration
            </h1>
            <p className="text-slate-400 text-[14px] italic mt-1">
              Earnings, deductions, payout cycle, and compliance documents
            </p>
          </div>
          <button
            onClick={() => setShowForm16(true)}
            className="cursor-pointer bg-brand-navy text-brand-gold px-5 py-2 rounded-sm text-[12px] uppercase tracking-widest font-bold hover:bg-brand-navy/90 transition-colors"
          >
            Download Form 16
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard label="Gross Salary" value={`INR ${totals.gross.toLocaleString()}`} valueClass="text-brand-navy" />
          <StatCard
            label="Total Deductions"
            value={`INR ${totals.totalDeductions.toLocaleString()}`}
            valueClass="text-brand-maroon"
          />
          <StatCard label="Net Credit" value={`INR ${totals.net.toLocaleString()}`} valueClass="text-emerald-600" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-8 bg-white border border-slate-100 shadow-sm rounded-sm p-6">
            <h3 className="text-brand-maroon font-serif text-[20px] font-semibold mb-4 pb-2 border-b border-slate-100">
              Current Salary Structure
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <BreakdownPanel title="Earnings" rows={earnings} tone="positive" />
              <BreakdownPanel title="Deductions" rows={deductions} tone="critical" />
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex justify-between items-end gap-4 flex-wrap">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">
                  Current Net Salary
                </p>
                <p className="text-brand-navy font-serif text-[34px] font-semibold leading-none">
                  INR {totals.net.toLocaleString()}
                </p>
              </div>
              <button
                onClick={() => setSelectedSlip(latestSlip)}
                className="cursor-pointer bg-brand-maroon text-white px-5 py-2 rounded-sm text-[11px] uppercase tracking-widest font-bold hover:bg-brand-maroon/90 transition-colors"
              >
                View Payslip
              </button>
            </div>
          </div>

          <div className="xl:col-span-4 space-y-4">
            <div className="bg-brand-gold text-white border border-brand-gold/20 rounded-sm shadow-sm p-5">
              <h4 className="font-display text-[17px] font-semibold uppercase tracking-widest mb-3">
                Compliance Window
              </h4>
              <p className="text-[13px] italic leading-relaxed text-white/90 mb-4">
                Form 16 and salary certificates for FY 2025-26 are ready for digital download.
              </p>
              <button
                onClick={() => setShowForm16(true)}
                className="cursor-pointer w-full bg-white text-brand-navy py-2.5 rounded-sm text-[11px] font-bold uppercase tracking-widest hover:bg-brand-navy hover:text-white transition-colors"
              >
                Open Tax Docs
              </button>
            </div>

            <div className="bg-white border border-slate-100 shadow-sm rounded-sm p-5">
              <h4 className="text-brand-maroon font-serif text-[19px] font-semibold mb-4">Payout History</h4>
              <div className="space-y-3">
                {payrollHistory.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedSlip(item)}
                    className="cursor-pointer w-full border border-slate-100 rounded-sm p-3 bg-slate-50/40 hover:bg-white hover:border-brand-maroon/20 transition-colors text-left"
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <p className="text-brand-navy text-[14px] font-semibold">{item.month}</p>
                        <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mt-1">
                          {item.id} | {item.status}
                        </p>
                      </div>
                      <p className="text-brand-navy font-serif text-[18px] font-semibold">INR {item.net.toLocaleString()}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showForm16 ? (
        <ActionOverlay
          title="Form 16 Download"
          subtitle="Financial year 2025-26 | Institutional payroll office"
          onClose={() => setShowForm16(false)}
        >
          <div className="space-y-4">
            <Info label="FY" value="2025-26" />
            <Info label="PAN (masked)" value="ABCDE1234X" />
            <Info label="Taxable Income" value="INR 17,10,000" />
            <Info label="TDS Deducted" value="INR 1,56,200" />
            <button
              onClick={() => setShowForm16(false)}
              className="cursor-pointer w-full bg-brand-maroon text-white py-3 text-xs uppercase tracking-widest font-bold"
            >
              Confirm Download Request
            </button>
          </div>
        </ActionOverlay>
      ) : null}

      {selectedSlip ? (
        <ActionOverlay
          title="Payslip Details"
          subtitle={`${selectedSlip.month} | ${selectedSlip.id}`}
          onClose={() => setSelectedSlip(null)}
        >
          <div className="space-y-4">
            <Info label="Gross" value={`INR ${selectedSlip.gross.toLocaleString()}`} />
            <Info label="Deductions" value={`INR ${selectedSlip.deductions.toLocaleString()}`} />
            <Info label="Net Paid" value={`INR ${selectedSlip.net.toLocaleString()}`} />
            <Info label="Paid On" value={selectedSlip.paidOn} />
            <Info label="Bank Reference" value={selectedSlip.bankRef} />
            <button
              onClick={() => setSelectedSlip(null)}
              className="cursor-pointer w-full bg-brand-navy text-white py-3 text-xs uppercase tracking-widest font-bold"
            >
              Download Payslip PDF
            </button>
          </div>
        </ActionOverlay>
      ) : null}
    </>
  );
};

const BreakdownPanel = ({ title, rows, tone }) => (
  <div className="border border-slate-100 rounded-sm p-4 bg-slate-50/40">
    <p className="text-[11px] uppercase tracking-widest text-slate-400 font-bold mb-3">{title}</p>
    <div className="space-y-2">
      {rows.map((item) => (
        <div key={item.label} className="flex justify-between items-center border border-slate-100 rounded-sm p-2.5 bg-white">
          <p className="text-slate-500 text-[13px]">{item.label}</p>
          <p
            className={`font-display text-[16px] font-semibold ${
              tone === "critical" ? "text-brand-maroon" : "text-brand-navy"
            }`}
          >
            INR {item.value.toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  </div>
);

const StatCard = ({ label, value, valueClass }) => (
  <div className="bg-white border border-slate-100 rounded-sm shadow-sm p-5 text-center">
    <p className={`font-serif text-[30px] font-semibold leading-none ${valueClass}`}>{value}</p>
    <p className="text-[11px] uppercase tracking-widest text-slate-400 font-bold mt-2">{label}</p>
  </div>
);

const Info = ({ label, value }) => (
  <div className="border border-slate-100 rounded-sm p-3 bg-slate-50/40">
    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">{label}</p>
    <p className="text-brand-navy text-[14px] font-medium">{value}</p>
  </div>
);

export default Payroll;
