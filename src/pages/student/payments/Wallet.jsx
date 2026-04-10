import React, { useMemo, useState } from "react";
import { FINANCIAL_RECORDS } from "../../../mock/mockData";
import ActionOverlay from "../../../components/ui/ActionOverlay";

const formatAmount = (value) => `INR ${Math.abs(value).toLocaleString()}`;

const Wallet = () => {
  const [activeModal, setActiveModal] = useState(null);
  const [topupAmount, setTopupAmount] = useState(500);

  const creditsTotal = useMemo(
    () =>
      FINANCIAL_RECORDS.transactions
        .filter((txn) => txn.amount > 0)
        .reduce((sum, txn) => sum + txn.amount, 0),
    [],
  );

  const debitsTotal = useMemo(
    () =>
      FINANCIAL_RECORDS.transactions
        .filter((txn) => txn.amount < 0)
        .reduce((sum, txn) => sum + Math.abs(txn.amount), 0),
    [],
  );

  return (
    <>
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 space-y-12 pb-20">
        <div className="flex justify-between items-end mb-12 flex-wrap gap-6">
          <div>
            <h1 className="text-brand-navy font-serif text-[42px] font-semibold tracking-tight mb-2">
              Institutional Digital Wallet
            </h1>
            <p className="text-slate-400 font-sans italic text-[14px]">
              On-campus Micro-payments and Balance Ledger
            </p>
          </div>

          <div className="bg-brand-navy text-white p-8 rounded-sm shadow-sm shadow-brand-navy/20 text-center relative overflow-hidden min-w-72">
            <p className="text-[12px] uppercase font-bold tracking-[0.15em] opacity-60 mb-2">
              Available Balance
            </p>
            <p className="text-[40px] font-serif font-bold tracking-tight">
              {formatAmount(FINANCIAL_RECORDS.balance)}
            </p>
            <p className="text-[10px] uppercase tracking-widest mt-2 text-brand-gold">
              Credits: {formatAmount(creditsTotal)} | Debits: {formatAmount(debitsTotal)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <button
            onClick={() => setActiveModal("topup")}
            className="bg-brand-gold text-white p-8 flex items-center justify-between group hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-brand-gold/10 rounded-sm cursor-pointer"
          >
            <div className="flex items-center gap-6 text-left">
              <span className="material-symbols-outlined text-[40px]">add_task</span>
              <div>
                <h3 className="font-display font-bold text-[20px] uppercase tracking-widest">
                  Add Credits
                </h3>
                <p className="text-[12px] opacity-80 font-sans">
                  Instant UPI or card top-up
                </p>
              </div>
            </div>
            <span className="material-symbols-outlined text-[30px] group-hover:translate-x-2 transition-transform">
              arrow_forward
            </span>
          </button>

          <button
            onClick={() => setActiveModal("link")}
            className="bg-white border-2 border-brand-maroon/20 text-brand-maroon p-8 flex items-center justify-between group hover:bg-brand-maroon/5 active:scale-95 transition-all shadow-sm rounded-sm cursor-pointer"
          >
            <div className="flex items-center gap-6 text-left">
              <span className="material-symbols-outlined text-[40px]">id_card</span>
              <div>
                <h3 className="font-display font-bold text-[20px] uppercase tracking-widest">
                  Link Student ID
                </h3>
                <p className="text-[12px] opacity-80 font-sans">
                  Enable NFC tap-to-pay
                </p>
              </div>
            </div>
            <span className="material-symbols-outlined text-[30px] group-hover:translate-x-2 transition-transform">
              qr_code_2
            </span>
          </button>
        </div>

        <div className="space-y-8">
          <h3 className="text-brand-navy font-display text-[20px] font-semibold uppercase tracking-widest pb-4 border-b border-slate-100">
            Transaction History
          </h3>

          <div className="bg-white border border-slate-100 shadow-sm rounded-sm overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <th className="p-6">Transaction ID</th>
                  <th className="p-6">Date</th>
                  <th className="p-6">Description</th>
                  <th className="p-6">Type</th>
                  <th className="p-6 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {FINANCIAL_RECORDS.transactions.map((txn) => (
                  <tr key={txn.id} className="hover:bg-slate-50/40 transition-all">
                    <td className="p-6 font-sans text-slate-300 text-[11px] font-bold tracking-widest">
                      {txn.id}
                    </td>
                    <td className="p-6 font-sans text-slate-400 text-[14px]">{txn.date}</td>
                    <td className="p-6 font-serif text-brand-navy text-[14px]">{txn.desc}</td>
                    <td className="p-6 font-sans text-[11px] uppercase tracking-widest text-slate-500">
                      {txn.type}
                    </td>
                    <td
                      className={`p-6 text-right font-sans font-bold text-[16px] ${txn.amount < 0 ? "text-brand-maroon" : "text-emerald-600"}`}
                    >
                      {txn.amount < 0 ? "-" : "+"} {formatAmount(txn.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {activeModal === "topup" ? (
        <ActionOverlay
          title="Add Wallet Credits"
          subtitle="Top-up your institutional wallet instantly"
          onClose={() => setActiveModal(null)}
        >
          <div className="space-y-6">
            <label className="block text-xs uppercase tracking-widest font-bold text-slate-400">
              Enter Amount
            </label>
            <input
              type="number"
              min={100}
              step={100}
              value={topupAmount}
              onChange={(e) => setTopupAmount(Number(e.target.value) || 0)}
              className="w-full border border-slate-200 px-4 py-3 text-brand-navy text-[20px] font-serif focus:outline-none"
            />
            <div className="grid grid-cols-3 gap-3">
              {[500, 1000, 2000].map((amount) => (
                <button
                  key={amount}
                  onClick={() => setTopupAmount(amount)}
                  className="cursor-pointer border border-brand-gold/30 py-2 text-brand-gold text-xs font-bold uppercase tracking-widest hover:bg-brand-gold hover:text-white transition-colors"
                >
                  INR {amount}
                </button>
              ))}
            </div>
            <button
              onClick={() => setActiveModal(null)}
              className="cursor-pointer w-full bg-brand-gold text-white py-3 text-xs font-bold uppercase tracking-widest"
            >
              Proceed to Payment Gateway
            </button>
          </div>
        </ActionOverlay>
      ) : null}

      {activeModal === "link" ? (
        <ActionOverlay
          title="Link Student ID"
          subtitle="Activate NFC payment for canteen and campus outlets"
          onClose={() => setActiveModal(null)}
        >
          <div className="space-y-6">
            <div className="bg-slate-50 border border-slate-100 p-6 rounded-sm">
              <p className="text-brand-navy font-serif text-[20px] font-bold mb-2">Current Linked IDs</p>
              <p className="text-slate-500 font-sans text-[13px]">2024BCE8001 | Active</p>
              <p className="text-slate-500 font-sans text-[13px]">Hostel Access Card | Active</p>
            </div>
            <button
              onClick={() => setActiveModal(null)}
              className="cursor-pointer w-full bg-brand-maroon text-white py-3 text-xs font-bold uppercase tracking-widest"
            >
              Generate New QR Pairing
            </button>
          </div>
        </ActionOverlay>
      ) : null}
    </>
  );
};

export default Wallet;

