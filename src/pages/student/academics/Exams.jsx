import React from "react";
import { COURSES, MARKS_SUMMARY, PYQS } from "../../../mock/mockData";

const Exams = () => {
  const getCourseName = (id) => COURSES.find((c) => c.id === id)?.name || id;

  const exams = [
    {
      id: "CS202",
      date: "2026-05-15",
      time: "09:00 AM - 12:00 PM",
      room: "Examination Hall A",
      seat: "A-12",
    },
    {
      id: "CS303",
      date: "2026-05-18",
      time: "02:00 PM - 05:00 PM",
      room: "Examination Hall B",
      seat: "B-44",
    },
    {
      id: "CS204",
      date: "2026-05-22",
      time: "09:00 AM - 12:00 PM",
      room: "Library Hall 1",
      seat: "L1-02",
    },
    {
      id: "MATH201",
      date: "2026-05-25",
      time: "02:00 PM - 05:00 PM",
      room: "Examination Hall A",
      seat: "A-98",
    },
  ];

  return (
    <div className="space-y-12 pb-20">
      {/* ── HEADER ── */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-brand-navy font-serif text-[48px] font-bold mb-2">
            Examination Schedule
          </h1>
          <p className="text-slate-400 italic">
            Winter Semester Academic Evaluations
          </p>
        </div>
      </div>

      {/* ── EXAMS SECTION CARD ── */}
      <div className="bg-white border border-slate-100 shadow-sm rounded-sm p-8">
        <div className="mb-8 pb-2 border-b border-slate-50 relative">
          <h2 className="text-brand-maroon font-serif text-[28px] font-bold">
            Scheduled Examinations
          </h2>
          <span className="absolute bottom-0 left-0 w-20 h-[2px] bg-brand-gold" />
        </div>

        <div className="grid gap-8">
          {exams.map((exam, idx) => (
            <div
              key={idx}
              className="cursor-default bg-white p-8 border border-slate-100 flex justify-between items-center group hover:border-slate-300 hover:shadow-lg transition-all rounded-sm"
            >
              <div className="flex gap-7 items-center">
                {/* Date Block */}
                <div className="text-center bg-slate-50 p-5 w-24 group-hover:bg-brand-navy group-hover:text-white transition">
                  <p className="text-xs uppercase mb-1">Day {idx + 1}</p>
                  <p className="text-2xl font-bold">
                    {exam.date.split("-")[2]}
                  </p>
                  <p className="text-sm">
                    {new Date(exam.date).toLocaleString("default", {
                      month: "short",
                    })}
                  </p>
                </div>

                {/* Course */}
                <div>
                  <h3 className="text-brand-navy text-[25px] font-display font-bold group-hover:text-brand-maroon">
                    {getCourseName(exam.id)}
                  </h3>
                  <p className="text-slate-400 text-sm uppercase">
                    {exam.id} - Final Examination
                  </p>
                </div>
              </div>

              {/* Right */}
              <div className="flex gap-10 items-center">
                <div className="text-right">
                  <p className="text-slate-400 text-xs uppercase mb-1">
                    Venue & Time
                  </p>
                  <p className="font-semibold ">{exam.room}</p>
                  <p className="text-brand-maroon group-hover:text-brand-gold">
                    {exam.time}
                  </p>
                </div>
                <div className="bg-brand-gold text-white px-5 py-3 text-center group-hover:bg-brand-maroon">
                  <p className="text-xs uppercase">Seat</p>
                  <p className="text-xl font-bold">{exam.seat}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── MARKS SECTION CARD ── */}
      <div className="bg-white border border-slate-100 shadow-sm rounded-sm p-8">
        <div className="mb-8 pb-2 border-b border-slate-50 relative">
          <h2 className="text-brand-maroon font-serif text-[28px] font-bold">
            Internal Performance Overview
          </h2>
          <span className="absolute bottom-0 left-0 w-20 h-[2px] bg-brand-gold" />
        </div>

        <div className="grid grid-cols-2 gap-6">
          {MARKS_SUMMARY.map((m, idx) => {
            const total = m.midterm + m.assignment + m.quiz;

            return (
              <div
                key={idx}
                className="border border-slate-100 p-6 rounded-sm flex justify-between items-center hover:shadow-lg transition"
              >
                <div>
                  <p className="text-slate-500 text-sm uppercase mb-1">
                    {getCourseName(m.courseId)}
                  </p>

                  <p className="text-brand-navy font-display text-[24px] font-semibold">
                    {total} / {m.max}
                  </p>
                </div>

                <div className="text-right text-[14px] text-slate-400">
                  <p>Mid: {m.midterm}</p>
                  <p>Assign: {m.assignment}</p>
                  <p>Quiz: {m.quiz}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── PYQs SECTION CARD ── */}
      <div className="bg-white border border-slate-100 shadow-sm rounded-sm p-8">
        <div className="mb-8 pb-2 border-b border-slate-50 relative">
          <h2 className="text-brand-maroon font-serif text-[28px] font-bold">
            Official Previous Year Question Papers
          </h2>
          <span className="absolute bottom-0 left-0 w-20 h-[2px] bg-brand-gold" />
        </div>

        <div className="space-y-8">
          {Object.keys(PYQS).map((courseId, idx) => (
            <div
              key={idx}
              className="border border-slate-100 p-6 rounded-sm hover:border-slate-300 transition"
            >
              <h3 className="text-brand-navy font-display text-[20px] font-semibold mb-5">
                {getCourseName(courseId)}
              </h3>

              <div className="grid grid-cols-2 gap-5">
                {PYQS[courseId].map((paper, i) => (
                  <div
                    key={i}
                    className="cursor-pointer bg-slate-50 border border-slate-100 p-5 flex justify-between items-center rounded-sm group hover:bg-white hover:border-brand-maroon/20 hover:shadow-sm transition"
                  >
                    <div>
                      <p className="text-brand-navy font-medium text-[14px] group-hover:text-brand-maroon">
                        {paper.title}
                      </p>
                      <p className="text-[11px] text-slate-300 uppercase mt-1">
                        {paper.year}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-brand-gold text-[11px] font-bold uppercase">
                      <span className="material-symbols-outlined text-[16px]">
                        description
                      </span>
                      View
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── INSTRUCTIONS CARD ── */}
      {/* ── INSTRUCTIONS CARDS ── */}
      <div className="bg-white border border-slate-100 shadow-sm rounded-sm px-10 py-6">
        {/* Header */}
        <div className="mb-6">
          <h4 className="text-brand-maroon font-serif text-[28px] font-bold">
            Candidate Instructions
          </h4>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="border border-slate-100 p-6 rounded-sm bg-slate-50/40 hover:shadow-md transition group">
            <span className="material-symbols-outlined text-brand-gold text-[28px] mb-3">
              badge
            </span>
            <p className="text-brand-navy font-medium text-[15px] group-hover:text-brand-maroon transition">
              Carrying your university ID card is mandatory at all times.
            </p>
          </div>

          {/* Card 2 */}
          <div className="border border-slate-100 p-6 rounded-sm bg-slate-50/40 hover:shadow-md transition group">
            <span className="material-symbols-outlined text-brand-gold text-[28px] mb-3">
              schedule
            </span>
            <p className="text-brand-navy font-medium text-[15px] group-hover:text-brand-maroon transition">
              Report to the examination hall at least 15 minutes early.
            </p>
          </div>

          {/* Card 3 */}
          <div className="border border-slate-100 p-6 rounded-sm bg-slate-50/40 hover:shadow-md transition group">
            <span className="material-symbols-outlined text-brand-gold text-[28px] mb-3">
              block
            </span>
            <p className="text-brand-navy font-medium text-[15px] group-hover:text-brand-maroon transition">
              Electronic devices are strictly prohibited inside the hall.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Exams;
