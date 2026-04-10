import React, { useMemo, useState } from "react";
import { HOSTEL_DATA, STUDENTS } from "../../../mock/mockData";
import ActionOverlay from "../../../components/ui/ActionOverlay";

const Hostel = () => {
  const [selectedMaintenance, setSelectedMaintenance] = useState(null);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const currentStudent = STUDENTS[0];
  const today = useMemo(
    () => new Date().toLocaleDateString("en-US", { weekday: "long" }),
    [],
  );
  const todayMessMenu =
    HOSTEL_DATA.messMenuByDay[today] || HOSTEL_DATA.messMenuByDay.Monday;

  return (
    <>
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 space-y-12 pb-20">
        <div className="flex justify-between items-end mb-12 flex-wrap gap-6">
          <div>
            <h1 className="text-brand-navy font-serif text-[42px] font-semibold tracking-tight mb-2">
              Campus Residential Services
            </h1>
            <p className="text-slate-400 font-sans italic text-[14px]">
              Hostel Allocation and Mess Management
            </p>
          </div>
          <div className="bg-brand-maroon text-white p-8 rounded-sm shadow-sm shadow-brand-maroon/20 text-center min-w-72">
            <p className="text-[12px] uppercase font-bold tracking-[0.15em] mb-2 opacity-70">Allocated Room</p>
            <p className="text-[32px] font-serif font-bold tracking-tight">
              {HOSTEL_DATA.allocation.block} - {HOSTEL_DATA.allocation.room}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-8 items-start">
          <div className="col-span-12 lg:col-span-8 space-y-8">
            <h3 className="text-brand-maroon font-serif text-[22px] font-semibold pb-4 border-b border-slate-50">Residential Occupants</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {HOSTEL_DATA.occupants.map((occupant) => (
                <div key={occupant.id} className="bg-white p-7 border border-slate-100 shadow-sm rounded-sm flex items-center gap-5 hover:bg-slate-50 transition-all">
                  <div className="w-14 h-14 bg-brand-navy/5 flex items-center justify-center rounded-full">
                    <span className="material-symbols-outlined text-brand-navy text-[26px]">person</span>
                  </div>
                  <div>
                    <h4 className="text-brand-navy font-display font-bold text-[18px]">{occupant.name}</h4>
                    <p className="text-slate-400 font-sans font-bold text-[10px] uppercase tracking-widest">
                      {occupant.role} | {occupant.dept} {occupant.id === currentStudent.id ? "| Student Profile Matched" : ""}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white p-8 border border-slate-100 shadow-sm rounded-sm">
              <h3 className="text-brand-maroon font-serif text-[20px] font-semibold mb-8">Maintenance Operations</h3>
              <div className="space-y-4">
                {HOSTEL_DATA.maintenance.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedMaintenance(item)}
                    className="w-full cursor-pointer text-left flex justify-between items-center p-5 bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-md transition-all rounded-sm"
                  >
                    <div className="flex gap-5 items-center">
                      <span className="material-symbols-outlined text-brand-gold">home_repair_service</span>
                      <div>
                        <p className="text-brand-navy font-display font-bold text-[15px]">{item.title}</p>
                        <p className="text-slate-400 font-sans text-[11px] font-bold uppercase tracking-widest">
                          Requested on {item.requestedOn}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-sm font-sans font-bold text-[10px] uppercase tracking-widest ${
                        item.status === "Completed"
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-rose-50 text-rose-500"
                      }`}
                    >
                      {item.status}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4 space-y-8">
            <div className="bg-brand-navy text-white p-8 rounded-sm">
              <h3 className="font-display text-[20px] font-semibold uppercase tracking-widest border-b border-white/10 pb-5 mb-6">
                Daily Mess Menu
              </h3>
              <p className="text-brand-gold/90 text-[11px] uppercase tracking-widest font-bold mb-5">
                Today: {today}
              </p>
              <div className="space-y-6">
                {todayMessMenu.map((menu) => (
                  <div key={menu.slot}>
                    <p className="text-brand-gold font-sans font-bold text-[10px] uppercase tracking-[0.15em] mb-2">
                      {menu.slot} ({menu.time})
                    </p>
                    <p className="font-serif text-[16px] italic opacity-90">{menu.items}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-8 border border-slate-100 shadow-sm text-center rounded-sm">
              <h4 className="text-brand-maroon font-serif text-[20px] font-bold mb-4">Hostel Warden Hotline</h4>
              <p className="text-slate-500 font-sans text-[13px] italic mb-7 leading-relaxed">
                {HOSTEL_DATA.warden.name} | {HOSTEL_DATA.warden.phone}
              </p>
              <button
                onClick={() => setIsAlertOpen(true)}
                className="cursor-pointer bg-brand-maroon text-white w-full py-4 font-display font-bold text-[12px] uppercase tracking-[0.15em]"
              >
                Raise Official Alert
              </button>
            </div>
          </div>
        </div>
      </div>

      {selectedMaintenance ? (
        <ActionOverlay
          title={selectedMaintenance.title}
          subtitle={`${selectedMaintenance.id} | ${selectedMaintenance.requestedOn}`}
          onClose={() => setSelectedMaintenance(null)}
        >
          <div className="space-y-4">
            <p className="text-slate-500 text-sm">{selectedMaintenance.note}</p>
            <p className="text-brand-navy text-sm uppercase tracking-widest font-bold">
              Current Status: {selectedMaintenance.status}
            </p>
          </div>
        </ActionOverlay>
      ) : null}

      {isAlertOpen ? (
        <ActionOverlay
          title="Raise Emergency Hostel Alert"
          subtitle="This alert is routed to the warden and support desk"
          onClose={() => setIsAlertOpen(false)}
        >
          <div className="space-y-4">
            <textarea
              rows={5}
              placeholder="Briefly describe the emergency"
              className="w-full border border-slate-200 p-3 text-sm"
            />
            <button
              onClick={() => setIsAlertOpen(false)}
              className="cursor-pointer w-full bg-brand-maroon text-white py-3 text-xs font-bold uppercase tracking-widest"
            >
              Submit Emergency Alert
            </button>
          </div>
        </ActionOverlay>
      ) : null}
    </>
  );
};

export default Hostel;

