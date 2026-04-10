import React, { useState } from "react";
import { WEEKLY_TIMETABLE } from "../../../mock/mockData";

const TimeTable = () => {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const hours = [
    "08:00 AM",
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "01:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
    "05:00 PM",
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 space-y-10 pb-20">
      {/* Header Section */}
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-brand-navy font-serif text-[44px] font-bold tracking-tight mb-2">
            Institutional Time Table
          </h1>
          <p className="text-slate-400 font-sans italic text-[14px]">
            Academic Session: Winter 2024-2026 • Semester III
          </p>
        </div>
        <div className="flex gap-4">
          <button className="cursor-pointer bg-white border border-slate-200 text-brand-navy px-10 py-2 text-[13px] font-bold uppercase tracking-widest rounded-sm hover:bg-slate-50 transition-all shadow-sm">
            Download PDF
          </button>
          <button className="cursor-pointer bg-brand-maroon text-white px-10 py-2 text-[13px] font-bold uppercase tracking-widest rounded-sm hover:bg-brand-maroon/90 transition-all shadow-lg shadow-brand-maroon/10">
            Sync to Calendar
          </button>
        </div>
      </div>

      {/* Majestic Grid */}
      <div className="bg-white p-8 border border-slate-100 shadow-xl shadow-slate-200/50 rounded-sm overflow-x-auto">
        <table className="w-full border-collapse min-w-[1000px]">
          <thead>
            <tr>
              <th className="p-4 border border-slate-100 bg-slate-50/50 w-32"></th>
              {hours.map((hour) => (
                <th
                  key={hour}
                  className="p-4 border border-slate-100 bg-slate-50/50 text-brand-navy font-display text-[13px] font-bold uppercase tracking-widest"
                >
                  {hour}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {days.map((day) => (
              <tr key={day}>
                <td className="p-6 border border-slate-100 font-serif text-[18px] font-bold text-brand-maroon bg-slate-50/30">
                  {day}
                </td>
                {hours.map((hour) => {
                  const [time, modifier] = hour.split(" ");
                  let [hoursPart, minutes] = time.split(":");

                  let hour24 = parseInt(hoursPart, 10);

                  if (modifier === "PM" && hour24 !== 12) {
                    hour24 += 12;
                  }
                  if (modifier === "AM" && hour24 === 12) {
                    hour24 = 0;
                  }

                  const startTime = `${hour24.toString().padStart(2, "0")}:${minutes}`;
                  // Simple matching logic for the demo timetable entries
                  const slot = WEEKLY_TIMETABLE[day]?.find((s) =>
                    s.time.startsWith(startTime),
                  );

                  return (
                    <td
                      key={hour}
                      className="p-1 border border-slate-100 min-h-[120px] relative group h-32"
                    >
                      {slot ? (
                        <div
                          className={clsx(
                            "absolute inset-1 p-4 rounded-sm transition-all duration-300 flex flex-col justify-between border shadow-sm",
                            slot.type === "Lecture"
                              ? "bg-brand-navy text-white border-brand-navy/20 hover:scale-[1.03] hover:shadow-xl z-10"
                              : "bg-brand-gold text-white border-brand-gold/20 hover:scale-[1.03] hover:shadow-xl z-10",
                          )}
                        >
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-widest opacity-60 mb-1">
                              {slot.slot}
                            </p>
                            <p className="text-[13px] font-display font-medium leading-tight mb-2">
                              {slot.id}
                            </p>
                          </div>
                          <div className="mt-auto">
                            <p className="text-[10px] font-sans flex items-center gap-1">
                              {/* <span className="material-symbols-outlined text-[12px]">
                                location_on
                              </span> */}
                              {slot.room}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="w-full h-full bg-slate-50/10 group-hover:bg-slate-50/40 transition-colors" />
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Legend & Advice */}
      <div className="grid grid-cols-3 gap-10 mt-8">
        <div className="bg-white p-8 border border-slate-100 shadow-sm flex items-center gap-6 rounded-sm">
          <div className="w-4 h-4 rounded-full bg-brand-navy shadow-[0_0_8px_rgba(0,35,102,0.5)]" />
          <div>
            <p className="text-brand-navy font-display font-bold text-[18px]">
              Theory Lectures
            </p>
            <p className="text-slate-400 text-[11px] font-sans uppercase tracking-tighter">
              Campus Blocks & Halls
            </p>
          </div>
        </div>
        <div className="bg-white p-8 border border-slate-100 shadow-sm flex items-center gap-6 rounded-sm">
          <div className="w-4 h-4 rounded-full bg-brand-gold shadow-[0_0_8px_rgba(212,175,55,0.5)]" />
          <div>
            <p className="text-brand-navy font-display font-bold text-[18px]">
              Laboratory Sessions
            </p>
            <p className="text-slate-400 text-[11px] font-sans uppercase tracking-tighter">
              Specialized Research Labs
            </p>
          </div>
        </div>
        <div className="bg-white p-8 border border-slate-100 shadow-sm rounded-sm flex items-center justify-center text-center">
          <p className="text-slate-800 font-display italic text-[14px]">
            Timetable is subject to dynamic changes by the Office of the
            Registrar.
          </p>
        </div>
      </div>
    </div>
  );
};

// Helper for dynamic classes
const clsx = (...classes) => classes.filter(Boolean).join(" ");

export default TimeTable;
