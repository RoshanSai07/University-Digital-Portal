import React, { useEffect, useMemo, useState } from "react";
import ActionOverlay from "../../../components/ui/ActionOverlay";
import { facultyService } from "../../../services/facultyService";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const Schedule = () => {
  const [weeklySchedule, setWeeklySchedule] = useState({});
  const [selectedDay, setSelectedDay] = useState(
    new Date().toLocaleDateString("en-US", { weekday: "long" }),
  );
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [showCreateOverlay, setShowCreateOverlay] = useState(false);
  const [createForm, setCreateForm] = useState({
    day: "Monday",
    course: "",
    section: "",
    type: "Lecture",
    room: "",
    slot: "",
    time: "",
  });

  useEffect(() => {
    facultyService.getWeeklySchedule().then((data) => {
      setWeeklySchedule(data);
      if (!data[selectedDay]) {
        setSelectedDay("Monday");
      }
    });
  }, [selectedDay]);

  const slotsForDay = weeklySchedule[selectedDay] || [];

  const summary = useMemo(() => {
    const allSlots = Object.values(weeklySchedule).flat();
    const total = allSlots.length;
    const courses = new Set(allSlots.map((slot) => slot.courseId)).size;

    return {
      total,
      courses,
      today: slotsForDay.length,
    };
  }, [weeklySchedule, slotsForDay.length]);

  const handleCreate = () => {
    if (!createForm.course || !createForm.time || !createForm.room) return;

    const next = {
      id: `SCH-${Date.now()}`,
      courseId: createForm.course.split(" - ")[0] || "NEW",
      course: createForm.course,
      section: createForm.section || "Section Pending",
      type: createForm.type,
      room: createForm.room,
      slot: createForm.slot || "NA",
      time: createForm.time,
    };

    setWeeklySchedule((prev) => ({
      ...prev,
      [createForm.day]: [next, ...(prev[createForm.day] || [])],
    }));
    setShowCreateOverlay(false);
    setCreateForm({
      day: "Monday",
      course: "",
      section: "",
      type: "Lecture",
      room: "",
      slot: "",
      time: "",
    });
  };

  return (
    <>
      <div className="space-y-8 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex justify-between items-end gap-5 flex-wrap">
          <div>
            <h1 className="text-brand-navy font-serif text-[42px] font-semibold leading-tight">
              Faculty Schedule
            </h1>
            <p className="text-slate-400 text-[14px] italic mt-1">
              Weekly academic engagements and lab supervision tracker
            </p>
          </div>
          <button
            onClick={() => setShowCreateOverlay(true)}
            className="cursor-pointer bg-brand-navy text-brand-gold px-5 py-2 rounded-sm text-[12px] uppercase tracking-widest font-bold hover:bg-brand-navy/90 transition-colors"
          >
            Block New Slot
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard label="Courses Handled" value={`${summary.courses}`} />
          <StatCard label="Weekly Sessions" value={`${summary.total}`} />
          <StatCard label="Today's Sessions" value={`${summary.today}`} />
        </div>

        <div className="bg-white border border-slate-100 rounded-sm shadow-sm p-4 flex flex-wrap gap-2">
          {DAYS.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`cursor-pointer px-3 py-1.5 rounded-sm text-[11px] uppercase tracking-widest font-bold transition-colors ${
                selectedDay === day
                  ? "bg-brand-maroon text-white"
                  : "bg-slate-50 text-slate-500 hover:bg-slate-100"
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {slotsForDay.length === 0 ? (
            <div className="bg-white border border-slate-100 rounded-sm shadow-sm p-8 text-center text-slate-400 italic">
              No sessions scheduled for {selectedDay}.
            </div>
          ) : (
            slotsForDay.map((slot) => (
              <div
                key={slot.id}
                className="bg-white border border-slate-100 rounded-sm shadow-sm p-5 hover:border-brand-maroon/20 transition-colors"
              >
                <div className="flex justify-between items-start gap-4 flex-wrap mb-3">
                  <div>
                    <p className="text-slate-300 text-[10px] uppercase tracking-widest font-bold mb-1">
                      {slot.courseId} | {slot.section}
                    </p>
                    <h4 className="text-brand-navy font-serif text-[20px] font-semibold">
                      {slot.course}
                    </h4>
                  </div>
                  <span className="px-3 py-1 bg-brand-navy/10 text-brand-navy border border-brand-navy/20 rounded-sm text-[10px] uppercase tracking-widest font-bold">
                    {slot.type}
                  </span>
                </div>

                <div className="flex justify-between items-center gap-4 flex-wrap border-t border-slate-100 pt-3">
                  <div className="flex flex-wrap gap-2">
                    <Pill icon="schedule" text={slot.time} />
                    <Pill icon="location_on" text={slot.room} />
                    <Pill icon="layers" text={slot.slot} />
                  </div>
                  <button
                    onClick={() => setSelectedSlot(slot)}
                    className="cursor-pointer border border-brand-maroon/30 text-brand-maroon px-3 py-1.5 rounded-sm text-[11px] uppercase tracking-widest font-bold hover:bg-brand-maroon hover:text-white transition-colors"
                  >
                    Review Session
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {selectedSlot ? (
        <ActionOverlay
          title="Session Details"
          subtitle={`${selectedDay} | ${selectedSlot.courseId}`}
          onClose={() => setSelectedSlot(null)}
        >
          <div className="space-y-4">
            <Detail label="Course" value={selectedSlot.course} />
            <Detail label="Section" value={selectedSlot.section} />
            <Detail label="Type" value={selectedSlot.type} />
            <Detail label="Time" value={selectedSlot.time} />
            <Detail label="Room" value={selectedSlot.room} />
            <Detail label="Slot" value={selectedSlot.slot} />
          </div>
        </ActionOverlay>
      ) : null}

      {showCreateOverlay ? (
        <ActionOverlay
          title="Block New Faculty Slot"
          subtitle="Add lecture, lab, or tutorial session"
          onClose={() => setShowCreateOverlay(false)}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <select
              value={createForm.day}
              onChange={(e) => setCreateForm((prev) => ({ ...prev, day: e.target.value }))}
              className="border border-slate-200 p-3 text-sm"
            >
              {DAYS.map((day) => (
                <option key={day} value={day}>
                  {day}
                </option>
              ))}
            </select>
            <input
              placeholder="Course (eg. CSE2001 - DBMS)"
              value={createForm.course}
              onChange={(e) => setCreateForm((prev) => ({ ...prev, course: e.target.value }))}
              className="border border-slate-200 p-3 text-sm"
            />
            <input
              placeholder="Section"
              value={createForm.section}
              onChange={(e) => setCreateForm((prev) => ({ ...prev, section: e.target.value }))}
              className="border border-slate-200 p-3 text-sm"
            />
            <select
              value={createForm.type}
              onChange={(e) => setCreateForm((prev) => ({ ...prev, type: e.target.value }))}
              className="border border-slate-200 p-3 text-sm"
            >
              <option>Lecture</option>
              <option>Lab</option>
              <option>Tutorial</option>
            </select>
            <input
              placeholder="Room"
              value={createForm.room}
              onChange={(e) => setCreateForm((prev) => ({ ...prev, room: e.target.value }))}
              className="border border-slate-200 p-3 text-sm"
            />
            <input
              placeholder="Time (eg. 14:00 - 15:00)"
              value={createForm.time}
              onChange={(e) => setCreateForm((prev) => ({ ...prev, time: e.target.value }))}
              className="border border-slate-200 p-3 text-sm"
            />
            <input
              placeholder="Slot code"
              value={createForm.slot}
              onChange={(e) => setCreateForm((prev) => ({ ...prev, slot: e.target.value }))}
              className="border border-slate-200 p-3 text-sm md:col-span-2"
            />
          </div>
          <button
            onClick={handleCreate}
            className="cursor-pointer w-full mt-4 bg-brand-maroon text-white py-3 text-xs uppercase tracking-widest font-bold"
          >
            Save Session
          </button>
        </ActionOverlay>
      ) : null}
    </>
  );
};

const StatCard = ({ label, value }) => (
  <div className="bg-white border border-slate-100 rounded-sm shadow-sm p-5 text-center">
    <p className="text-brand-navy font-serif text-[34px] font-semibold leading-none">{value}</p>
    <p className="text-[11px] uppercase tracking-widest text-slate-400 font-bold mt-2">{label}</p>
  </div>
);

const Pill = ({ icon, text }) => (
  <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-100 rounded-sm px-3 py-1.5 text-[11px] uppercase tracking-widest text-slate-500 font-bold">
    <span className="material-symbols-outlined text-[14px] text-brand-gold">{icon}</span>
    {text}
  </div>
);

const Detail = ({ label, value }) => (
  <div className="border border-slate-100 rounded-sm p-3 bg-slate-50/40">
    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">{label}</p>
    <p className="text-brand-navy text-[14px] font-medium">{value}</p>
  </div>
);

export default Schedule;
