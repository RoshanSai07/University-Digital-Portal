import React, { useState } from "react";
import { EDESK_DATA } from "../../../mock/mockData";
import ActionOverlay from "../../../components/ui/ActionOverlay";

const EDesk = () => {
  const [tickets, setTickets] = useState(EDESK_DATA.tickets);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newTicket, setNewTicket] = useState({
    type: EDESK_DATA.categories[0],
    info: "",
  });

  const createTicket = () => {
    if (!newTicket.info.trim()) return;

    const created = {
      id: `TKT-2026-${tickets.length + 100}`,
      date: new Date().toISOString().split("T")[0],
      type: newTicket.type,
      status: "In Progress",
      info: newTicket.info,
      thread: ["Ticket created by student.", "Awaiting administrative response."],
    };

    setTickets((prev) => [created, ...prev]);
    setNewTicket({ type: EDESK_DATA.categories[0], info: "" });
    setIsCreateOpen(false);
  };

  return (
    <>
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 space-y-12 pb-20">
        <div className="flex justify-between items-end mb-12 flex-wrap gap-6">
          <div>
            <h1 className="text-brand-navy font-serif text-[42px] font-semibold tracking-tight mb-2">
              e-Desk Support Portal
            </h1>
            <p className="text-slate-400 font-sans italic text-[14px]">
              Administrative Assistance and Issue Resolution Tracker
            </p>
          </div>
          <button
            onClick={() => setIsCreateOpen(true)}
            className="cursor-pointer bg-brand-maroon text-white px-10 py-4 rounded-sm flex items-center gap-4 shadow-lg shadow-brand-maroon/20 hover:translate-y-[-1px] transition-all"
          >
            <span className="material-symbols-outlined text-brand-gold">add_task</span>
            <p className="font-display font-medium text-[14px] uppercase tracking-[0.15em] text-brand-gold">
              Create New Ticket
            </p>
          </button>
        </div>

        <div className="space-y-8">
          <h3 className="text-brand-maroon font-serif text-[22px] font-semibold mb-6 pb-4 border-b border-slate-50 uppercase tracking-widest">
            Active Support Tickets
          </h3>

          {tickets.map((ticket) => (
            <div
              key={ticket.id}
              className="bg-white p-8 border border-slate-100 shadow-sm relative overflow-hidden hover:border-brand-maroon/20 hover:shadow-sm hover:scale-[1.01] transition-all rounded-sm flex justify-between items-center gap-8"
            >
              <div className="flex-1 flex gap-8 items-center">
                <div className="text-center bg-slate-50 p-5 min-w-[120px] rounded-sm">
                  <p className="text-[10px] font-sans font-bold text-slate-300 uppercase tracking-widest mb-2">Ref ID</p>
                  <p className="text-brand-navy font-display font-bold text-[16px] leading-none">{ticket.id}</p>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-3 flex-wrap">
                    <span className="px-3 py-1 bg-brand-maroon/5 text-brand-maroon font-sans font-bold text-[9px] uppercase tracking-widest rounded-sm border border-brand-maroon/10">
                      {ticket.type}
                    </span>
                    <p className="text-slate-300 font-sans text-[11px] font-bold uppercase tracking-widest">{ticket.date}</p>
                  </div>
                  <h4 className="text-brand-navy font-serif text-[20px] font-semibold mb-2">{ticket.info}</h4>
                </div>
              </div>

              <div className="text-right border-l border-slate-100 pl-8 flex flex-col items-end gap-5">
                <span
                  className={`px-6 py-2 rounded-sm font-sans font-bold text-[11px] uppercase tracking-widest shadow-sm ${
                    ticket.status === "Resolved"
                      ? "bg-emerald-50 text-emerald-600"
                      : ticket.status === "In Progress"
                        ? "bg-amber-50 text-amber-600"
                        : "bg-slate-50 text-slate-400"
                  }`}
                >
                  {ticket.status}
                </span>
                <button
                  onClick={() => setSelectedTicket(ticket)}
                  className="cursor-pointer text-brand-navy font-display font-bold text-[13px] uppercase tracking-widest hover:text-brand-maroon transition-all flex items-center gap-1"
                >
                  View Thread
                  <span className="material-symbols-outlined text-[18px]">arrow_right_alt</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-slate-50/50 p-12 border border-slate-100 text-center rounded-sm">
          <p className="text-slate-400 font-serif italic text-[18px] max-w-2xl mx-auto opacity-70">
            The e-Desk platform ensures institutional accountability. Every ticket is monitored for timely response and closure.
          </p>
        </div>
      </div>

      {selectedTicket ? (
        <ActionOverlay
          title="Ticket Thread"
          subtitle={`${selectedTicket.id} | ${selectedTicket.type}`}
          onClose={() => setSelectedTicket(null)}
        >
          <div className="space-y-3">
            {selectedTicket.thread.map((entry, index) => (
              <div key={index} className="bg-slate-50 border border-slate-100 p-4 text-sm text-slate-600">
                {entry}
              </div>
            ))}
          </div>
        </ActionOverlay>
      ) : null}

      {isCreateOpen ? (
        <ActionOverlay
          title="Create Support Ticket"
          subtitle="Raise an issue with the relevant department"
          onClose={() => setIsCreateOpen(false)}
        >
          <div className="space-y-4">
            <select
              value={newTicket.type}
              onChange={(e) => setNewTicket((prev) => ({ ...prev, type: e.target.value }))}
              className="w-full border border-slate-200 px-4 py-3 text-sm"
            >
              {EDESK_DATA.categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            <textarea
              rows={5}
              placeholder="Describe your issue"
              value={newTicket.info}
              onChange={(e) => setNewTicket((prev) => ({ ...prev, info: e.target.value }))}
              className="w-full border border-slate-200 p-3 text-sm"
            />
            <button
              onClick={createTicket}
              className="cursor-pointer w-full bg-brand-maroon text-white py-3 text-xs uppercase tracking-widest font-bold"
            >
              Submit Ticket
            </button>
          </div>
        </ActionOverlay>
      ) : null}
    </>
  );
};

export default EDesk;


