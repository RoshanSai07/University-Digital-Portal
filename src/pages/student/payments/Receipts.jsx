import React, { useMemo, useState } from "react";
import { PAYMENT_RECEIPTS } from "../../../mock/mockData";
import ActionOverlay from "../../../components/ui/ActionOverlay";

const formatAmount = (value) => `INR ${value.toLocaleString()}`;

const Receipts = () => {
  const [selectedReceipt, setSelectedReceipt] = useState(null);

  const totalReceipts = useMemo(
    () => PAYMENT_RECEIPTS.reduce((sum, receipt) => sum + receipt.amount, 0),
    [],
  );

  return (
    <>
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 space-y-12 pb-20">
        <div className="flex justify-between items-end mb-12 flex-wrap gap-6">
          <div>
            <h1 className="text-brand-navy font-serif text-[42px] font-semibold tracking-tight mb-2">
              Institutional Receipts
            </h1>
            <p className="text-slate-400 font-sans italic text-[14px]">
              Verified Payment Acknowledgements
            </p>
          </div>
          <div className="bg-brand-navy text-white px-8 py-4 rounded-sm flex items-center gap-4">
            <span className="material-symbols-outlined text-brand-gold">history</span>
            <p className="font-display font-medium text-[13px] uppercase tracking-widest text-brand-gold">
              Archive Total: {formatAmount(totalReceipts)}
            </p>
          </div>
        </div>

        <div className="bg-white border border-slate-100 shadow-sm shadow-slate-200/50 rounded-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <th className="p-6">Reference ID</th>
                <th className="p-6">Date</th>
                <th className="p-6">Category</th>
                <th className="p-6">Method</th>
                <th className="p-6 text-right">Amount</th>
                <th className="p-6 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {PAYMENT_RECEIPTS.map((receipt) => (
                <tr key={receipt.id} className="hover:bg-slate-50/20 group transition-all">
                  <td className="p-6 font-sans font-bold text-slate-300 text-[11px] tracking-widest uppercase">
                    {receipt.id}
                  </td>
                  <td className="p-6 font-sans text-slate-400 text-[14px]">{receipt.date}</td>
                  <td className="p-6 font-serif font-bold text-brand-navy text-[17px]">{receipt.type}</td>
                  <td className="p-6 font-sans text-slate-500 font-medium text-[12px] uppercase">
                    {receipt.method}
                  </td>
                  <td className="p-6 text-right font-display font-bold text-brand-navy text-[17px]">
                    {formatAmount(receipt.amount)}
                  </td>
                  <td className="p-6 text-center">
                    <button
                      onClick={() => setSelectedReceipt(receipt)}
                      className="cursor-pointer bg-brand-gold text-white p-3 rounded-sm hover:scale-110 active:scale-95 transition-all shadow-md shadow-brand-gold/10"
                    >
                      <span className="material-symbols-outlined text-[20px]">download</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-8 border border-dashed border-slate-100 text-center rounded-sm">
          <p className="text-[12px] font-sans font-bold text-slate-300 uppercase tracking-[0.35em]">
            End of Verified Transaction Ledger
          </p>
        </div>
      </div>

      {selectedReceipt ? (
        <ActionOverlay
          title="Receipt Download Ready"
          subtitle={`${selectedReceipt.id} | ${selectedReceipt.method}`}
          onClose={() => setSelectedReceipt(null)}
        >
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-slate-50 border border-slate-100 p-4">
                <p className="text-slate-400 text-xs uppercase tracking-widest font-bold">Category</p>
                <p className="text-brand-navy font-serif text-[18px]">{selectedReceipt.type}</p>
              </div>
              <div className="bg-slate-50 border border-slate-100 p-4">
                <p className="text-slate-400 text-xs uppercase tracking-widest font-bold">Amount</p>
                <p className="text-brand-maroon font-serif text-[18px]">{formatAmount(selectedReceipt.amount)}</p>
              </div>
              <div className="bg-slate-50 border border-slate-100 p-4 col-span-2">
                <p className="text-slate-400 text-xs uppercase tracking-widest font-bold">Payment Reference</p>
                <p className="text-brand-navy font-display text-[18px]">{selectedReceipt.reference}</p>
              </div>
            </div>
            <button
              onClick={() => setSelectedReceipt(null)}
              className="cursor-pointer w-full bg-brand-navy text-white py-3 text-xs uppercase tracking-widest font-bold"
            >
              Download PDF
            </button>
          </div>
        </ActionOverlay>
      ) : null}
    </>
  );
};

export default Receipts;

