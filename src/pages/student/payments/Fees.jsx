import React, { useMemo, useState } from "react";
import {
  FINANCIAL_RECORDS,
  FEE_PAYMENT_HISTORY,
} from "../../../mock/mockData";
import ActionOverlay from "../../../components/ui/ActionOverlay";

const formatAmount = (value) => `INR ${value.toLocaleString()}`;

const Fees = () => {
  const [selectedDue, setSelectedDue] = useState(null);

  const pendingDues = useMemo(
    () => FINANCIAL_RECORDS.dues.filter((due) => due.status === "Pending"),
    [],
  );

  const totalOutstanding = useMemo(
    () => pendingDues.reduce((sum, due) => sum + due.amount, 0),
    [pendingDues],
  );

  const paidTotal = useMemo(
    () => FEE_PAYMENT_HISTORY.reduce((sum, item) => sum + item.amount, 0),
    [],
  );

  return (
    <>
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 space-y-12 pb-20">
        <div className="flex justify-between items-end mb-12 gap-6 flex-wrap">
          <div>
            <h1 className="text-brand-navy font-serif text-[42px] font-semibold tracking-tight mb-2">
              Finance and Fee Portal
            </h1>
            <p className="text-slate-400 font-sans italic text-[14px]">
              Administrative Billing and Dues
            </p>
          </div>

          <div className="bg-brand-maroon text-white p-8 rounded-sm shadow-sm shadow-brand-maroon/20 text-center min-w-72">
            <p className="text-[12px] uppercase font-bold tracking-widest opacity-70 mb-2">
              Total Outstanding
            </p>
            <p className="text-[34px] font-serif font-bold">
              {formatAmount(totalOutstanding)}
            </p>
          </div>
        </div>

        <div className="space-y-8">
          <h3 className="text-brand-maroon font-display text-[20px] font-semibold uppercase tracking-widest pb-4 border-b border-slate-100">
            Pending Invoices
          </h3>

          {pendingDues.map((due) => (
            <div
              key={due.id}
              className="bg-white p-8 border border-slate-100 shadow-sm flex justify-between items-center gap-6 group hover:bg-slate-50/50 transition-all rounded-sm"
            >
              <div className="flex gap-8 items-center">
                <div className="w-14 h-14 bg-rose-50 flex items-center justify-center rounded-sm shrink-0">
                  <span className="material-symbols-outlined text-rose-500 text-[30px]">
                    payments
                  </span>
                </div>
                <div>
                  <h4 className="text-brand-navy font-serif text-[20px] font-semibold group-hover:text-brand-maroon transition-colors">
                    {due.title}
                  </h4>
                  <p className="text-slate-400 font-sans text-[11px] font-bold uppercase tracking-widest mt-1">
                    Invoice ID: {due.id} | Deadline: {due.deadline}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-brand-navy font-serif text-[26px] font-bold">
                    {formatAmount(due.amount)}
                  </p>
                  <span className="text-rose-500 font-sans text-[10px] font-bold uppercase tracking-widest bg-rose-50 px-3 py-1 rounded-sm">
                    {due.status}
                  </span>
                </div>

                <button
                  onClick={() => setSelectedDue(due)}
                  className="bg-brand-maroon text-white px-8 py-3 text-[12px] font-display font-bold rounded-sm shadow-lg shadow-brand-maroon/10 hover:translate-y-[-1px] active:scale-95 transition-all cursor-pointer uppercase tracking-widest"
                >
                  Pay Now
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-8">
          <div className="flex justify-between items-center border-b border-slate-100 pb-4">
            <h3 className="text-brand-navy font-display text-[20px] font-semibold uppercase tracking-widest">
              Fee Payment History
            </h3>
            <span className="text-[11px] font-sans font-bold uppercase tracking-widest text-slate-400">
              Paid Total: {formatAmount(paidTotal)}
            </span>
          </div>

          <div className="bg-white border border-slate-100 shadow-sm rounded-sm overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <th className="p-6">Date</th>
                  <th className="p-6">Description</th>
                  <th className="p-6">Method</th>
                  <th className="p-6 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {FEE_PAYMENT_HISTORY.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/20">
                    <td className="p-6 font-sans text-[14px] text-slate-400">
                      {item.date}
                    </td>
                    <td className="p-6 font-serif text-brand-navy text-[17px]">
                      {item.title}
                    </td>
                    <td className="p-6 font-sans text-[12px] uppercase tracking-widest text-slate-500">
                      {item.method}
                    </td>
                    <td className="p-6 text-right font-sans font-bold text-brand-navy text-[15px]">
                      {formatAmount(item.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {selectedDue ? (
        <ActionOverlay
          title="Confirm Fee Payment"
          subtitle={`${selectedDue.id} | ${selectedDue.title}`}
          onClose={() => setSelectedDue(null)}
        >
          <div className="space-y-6">
            <div className="bg-slate-50 border border-slate-100 rounded-sm p-6 space-y-2">
              <p className="text-slate-500 text-[12px] uppercase tracking-widest font-bold">
                Amount Payable
              </p>
              <p className="text-brand-maroon font-serif text-[34px] font-bold">
                {formatAmount(selectedDue.amount)}
              </p>
              <p className="text-slate-500 font-sans text-[13px]">
                Deadline: {selectedDue.deadline}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                "Net Banking",
                "UPI",
                "Wallet",
              ].map((method) => (
                <button
                  key={method}
                  className="cursor-pointer bg-white border border-brand-navy/20 text-brand-navy py-3 px-4 text-[12px] uppercase tracking-widest font-bold hover:bg-brand-navy hover:text-white transition-colors rounded-sm"
                >
                  {method}
                </button>
              ))}
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => setSelectedDue(null)}
                className="cursor-pointer px-5 py-2 border border-slate-200 text-slate-500 text-xs uppercase tracking-widest font-bold rounded-sm"
              >
                Cancel
              </button>
              <button
                onClick={() => setSelectedDue(null)}
                className="cursor-pointer px-6 py-2 bg-brand-maroon text-white text-xs uppercase tracking-widest font-bold rounded-sm"
              >
                Continue to Gateway
              </button>
            </div>
          </div>
        </ActionOverlay>
      ) : null}
    </>
  );
};

export default Fees;


