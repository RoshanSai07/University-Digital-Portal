import React, { useState } from "react";
import { PAYMENT_INTIMATIONS } from "../../../mock/mockData";
import ActionOverlay from "../../../components/ui/ActionOverlay";

const Intimations = () => {
  const [selectedNotice, setSelectedNotice] = useState(null);

  return (
    <>
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 space-y-12 pb-20">
        <div className="flex justify-between items-end mb-12 flex-wrap gap-6">
          <div>
            <h1 className="text-brand-navy font-serif text-[42px] font-semibold tracking-tight mb-2">
              Payment Intimations
            </h1>
            <p className="text-slate-400 font-sans italic text-[14px]">
              Administrative Notices and Financial Dues
            </p>
          </div>
          <div className="bg-brand-gold text-white px-8 py-4 rounded-sm flex items-center gap-3">
            <span className="material-symbols-outlined">notifications_active</span>
            <p className="font-display font-medium text-[14px] uppercase tracking-widest">Notice Board</p>
          </div>
        </div>

        <div className="space-y-8">
          {PAYMENT_INTIMATIONS.map((notice) => (
            <div
              key={notice.id}
              className="bg-white p-8 border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-sm hover:scale-[1.01] transition-all rounded-sm"
            >
              {notice.type === "Urgent" ? (
                <div className="absolute top-0 left-0 w-1.5 h-full bg-brand-maroon" />
              ) : null}

              <div className="flex justify-between items-start mb-6">
                <div className="flex gap-4 items-center flex-wrap">
                  <span
                    className={`px-4 py-1.5 rounded-sm font-sans font-bold text-[10px] uppercase tracking-widest ${
                      notice.type === "Urgent"
                        ? "bg-brand-maroon text-white"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {notice.type}
                  </span>
                  <p className="text-slate-300 font-sans text-[11px] font-bold uppercase tracking-widest">
                    {notice.date}
                  </p>
                </div>
                <span className="material-symbols-outlined text-slate-100 group-hover:text-brand-gold transition-colors text-[42px]">
                  info
                </span>
              </div>

              <h3 className="text-brand-navy font-serif text-[22px] font-semibold mb-4 group-hover:text-brand-maroon transition-colors">
                {notice.title}
              </h3>
              <p className="text-slate-500 font-serif text-[16px] leading-[1.7] italic max-w-2xl">
                {notice.info}
              </p>

              <div className="mt-8 pt-8 border-t border-slate-50 flex justify-end">
                <button
                  onClick={() => setSelectedNotice(notice)}
                  className="cursor-pointer text-brand-navy font-display font-bold text-[13px] uppercase tracking-widest hover:text-brand-maroon transition-colors flex items-center gap-2"
                >
                  View Detail
                  <span className="material-symbols-outlined text-[14px]">arrow_right_alt</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedNotice ? (
        <ActionOverlay
          title={selectedNotice.title}
          subtitle={`${selectedNotice.id} | ${selectedNotice.date}`}
          onClose={() => setSelectedNotice(null)}
        >
          <div className="space-y-6">
            <div className="bg-slate-50 border border-slate-100 p-6 rounded-sm">
              <p className="text-slate-500 text-xs uppercase tracking-widest font-bold mb-2">Detailed Notice</p>
              <p className="text-brand-navy font-serif text-[18px] leading-relaxed">{selectedNotice.info}</p>
            </div>
            <button
              onClick={() => setSelectedNotice(null)}
              className="cursor-pointer bg-brand-navy text-white px-6 py-3 text-xs uppercase tracking-widest font-bold rounded-sm"
            >
              Mark as Read
            </button>
          </div>
        </ActionOverlay>
      ) : null}
    </>
  );
};

export default Intimations;

