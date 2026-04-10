import React, { useMemo, useState } from "react";
import { OUTINGS } from "../../../mock/mockData";
import ActionOverlay from "../../../components/ui/ActionOverlay";

const Outings = () => {
  const [isRequestOpen, setIsRequestOpen] = useState(false);
  const [requests, setRequests] = useState(OUTINGS);
  const [form, setForm] = useState({ destination: "", date: "", type: "Local" });

  const approvedCount = useMemo(
    () => requests.filter((item) => item.status === "Approved").length,
    [requests],
  );

  const handleCreateRequest = () => {
    if (!form.destination || !form.date) return;

    setRequests((prev) => [
      {
        id: `OUT-${prev.length + 200}`,
        destination: form.destination,
        date: form.date,
        type: form.type,
        status: "Pending",
      },
      ...prev,
    ]);
    setForm({ destination: "", date: "", type: "Local" });
    setIsRequestOpen(false);
  };

  return (
    <>
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 space-y-12 pb-20">
        <div className="flex justify-between items-end mb-12 flex-wrap gap-6">
          <div>
            <h1 className="text-brand-navy font-serif text-[42px] font-semibold tracking-tight mb-2">
              Campus Outing Portal
            </h1>
            <p className="text-slate-400 font-sans italic text-[14px]">
              Local and Academic Permission Requests
            </p>
          </div>
          <button
            onClick={() => setIsRequestOpen(true)}
            className="cursor-pointer bg-brand-maroon text-white px-10 py-4 rounded-sm flex items-center gap-4 shadow-lg shadow-brand-maroon/10 hover:translate-y-[-1px] transition-all"
          >
            <span className="material-symbols-outlined text-brand-gold">add_circle</span>
            <p className="font-display font-bold text-[14px] uppercase tracking-widest text-brand-gold">
              New Request
            </p>
          </button>
        </div>

        <div className="bg-white border border-slate-100 rounded-sm p-5 flex justify-between items-center">
          <p className="text-slate-500 text-sm uppercase tracking-widest font-bold">Total Requests: {requests.length}</p>
          <p className="text-brand-navy text-sm uppercase tracking-widest font-bold">Approved: {approvedCount}</p>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {requests.map((out) => (
            <div
              key={out.id}
              className="bg-white p-8 border border-slate-100 shadow-sm flex justify-between items-center group hover:bg-slate-50/50 transition-all rounded-sm gap-6"
            >
              <div className="flex gap-8 items-center">
                <div className="w-14 h-14 bg-slate-50 flex items-center justify-center rounded-sm shrink-0 border border-slate-100 group-hover:bg-brand-gold/10 transition-colors">
                  <span className="material-symbols-outlined text-brand-gold text-[30px]">
                    {out.type === "Local" ? "location_on" : "account_balance"}
                  </span>
                </div>
                <div>
                  <h4 className="text-brand-navy font-serif text-[22px] font-semibold group-hover:text-brand-maroon transition-colors">
                    {out.destination}
                  </h4>
                  <p className="text-slate-400 font-sans text-[11px] font-bold uppercase tracking-widest mt-1">
                    Date: {out.date} | Type: {out.type} | ID: {out.id}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className="text-[10px] font-sans font-bold text-slate-300 uppercase tracking-widest mb-2">
                  Current Status
                </p>
                <span
                  className={`px-6 py-2 rounded-sm font-sans font-bold text-[11px] uppercase tracking-[0.15em] shadow-sm ${
                    out.status === "Approved"
                      ? "bg-emerald-50 text-emerald-600"
                      : "bg-amber-50 text-amber-600"
                  }`}
                >
                  {out.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-brand-navy text-white p-12 border-l-8 border-brand-gold rounded-sm shadow-md relative overflow-hidden">
          <h3 className="font-display text-[26px] font-bold uppercase tracking-widest mb-8">Outing Policies and Regulations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <p className="text-brand-gold font-sans font-bold text-[12px] uppercase tracking-widest mb-3">Local Outings</p>
              <p className="text-slate-300 font-serif text-[16px] leading-[1.7] italic">Submit at least 24 hours in advance. Campus return is mandatory by 21:00 on weekdays.</p>
            </div>
            <div>
              <p className="text-brand-gold font-sans font-bold text-[12px] uppercase tracking-widest mb-3">Weekend Home Visits</p>
              <p className="text-slate-300 font-serif text-[16px] leading-[1.7] italic">Valid guardian approval through registered email or SMS is mandatory.</p>
            </div>
          </div>
        </div>
      </div>

      {isRequestOpen ? (
        <ActionOverlay
          title="Create Outing Request"
          subtitle="Submit your destination and travel date"
          onClose={() => setIsRequestOpen(false)}
        >
          <div className="space-y-5">
            <input
              placeholder="Destination"
              value={form.destination}
              onChange={(e) => setForm((prev) => ({ ...prev, destination: e.target.value }))}
              className="w-full border border-slate-200 px-4 py-3 text-sm"
            />
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
              className="w-full border border-slate-200 px-4 py-3 text-sm"
            />
            <select
              value={form.type}
              onChange={(e) => setForm((prev) => ({ ...prev, type: e.target.value }))}
              className="w-full border border-slate-200 px-4 py-3 text-sm"
            >
              <option value="Local">Local</option>
              <option value="Academic">Academic</option>
            </select>
            <button
              onClick={handleCreateRequest}
              className="cursor-pointer w-full bg-brand-maroon text-white py-3 text-xs uppercase tracking-widest font-bold"
            >
              Submit Request
            </button>
          </div>
        </ActionOverlay>
      ) : null}
    </>
  );
};

export default Outings;


