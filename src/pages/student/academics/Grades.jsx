import React, { useState } from "react";
import { ACADEMIC_HISTORY } from "../../../mock/mockData";

const gradePoints = {
  S: 10,
  A: 9,
  B: 8,
  C: 7,
};

const Grades = () => {
  const [openSemester, setOpenSemester] = useState(null);

  let totalCredits = 0;
  let weightedPoints = 0;

  ACADEMIC_HISTORY.forEach((sem) => {
    sem.courses.forEach((c) => {
      totalCredits += c.credits;
      weightedPoints += (gradePoints[c.grade] || 0) * c.credits;
    });
  });

  const cgpa = (weightedPoints / totalCredits).toFixed(2);

  const toggleSemester = (semNum) => {
    setOpenSemester(openSemester === semNum ? null : semNum);
  };

  return (
    <div className="space-y-14 pb-20">
      {/* ── HEADER ── */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-brand-navy font-serif text-[44px] font-bold mb-1">
            Academic Transcript
          </h1>
          <p className="text-slate-400 italic">
            Institutional Grade Report & Credit Audit
          </p>
        </div>

        <div className="bg-brand-maroon border border-slate-200 rounded-sm px-10 py-4 flex gap-12">
          <div className="text-center">
            <p className="text-brand-gold text-[34px] font-bold">{cgpa}</p>
            <p className="text-slate-300 text-xs uppercase">CGPA</p>
          </div>

          <div className="w-[1px] bg-slate-100" />

          <div className="text-center">
            <p className="text-brand-gold text-[34px] font-bold">
              {totalCredits}
            </p>
            <p className="text-slate-300 text-xs uppercase">Credits</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {ACADEMIC_HISTORY.map((sem) => {
          const isOpen = openSemester === sem.semester;

          return (
            <div
              key={sem.semester}
              className="bg-white border border-slate-100 rounded-sm overflow-hidden transition-all"
            >
              {/* ── HEADER (LIGHT + ELEGANT) ── */}
              <div
                onClick={() => toggleSemester(sem.semester)}
                className="cursor-pointer px-8 py-5 flex justify-between items-center group hover:bg-slate-50 transition"
              >
                <div className="flex items-center gap-6">
                  {/* Thin Accent Line */}
                  <div className="w-[3px] h-10 bg-brand-gold opacity-70" />

                  <div>
                    <h3 className="text-brand-navy font-serif text-[20px] font-semibold tracking-tight">
                      Semester {sem.semester}
                    </h3>
                    <p className="text-[11px] text-slate-400 uppercase tracking-widest">
                      Academic Record
                    </p>
                  </div>
                </div>

                {/* Right Side */}
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-[10px] text-slate-400 uppercase">SGPA</p>
                    <p className="text-brand-navy font-serif text-[22px] font-semibold">
                      {sem.sgpa}
                    </p>
                  </div>

                  <span className="material-symbols-outlined text-slate-300 group-hover:text-brand-maroon transition">
                    {isOpen ? "expand_less" : "expand_more"}
                  </span>
                </div>
              </div>

              {/* ── EXPANDABLE CONTENT ── */}
              <div
                className={`transition-all duration-500 overflow-hidden ${
                  isOpen ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-8 pb-8">
                  {/* Subtle Divider */}
                  <div className="h-[1px] bg-slate-100 mb-6" />

                  <table className="w-full text-left">
                    <thead>
                      <tr className="text-[10px] text-slate-300 uppercase tracking-widest">
                        <th className="pb-3">Code</th>
                        <th className="pb-3">Course</th>
                        <th className="pb-3 text-center">Credits</th>
                        <th className="pb-3 text-right">Grade</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-50">
                      {sem.courses.map((c, i) => (
                        <tr key={i} className="hover:bg-slate-50/40 transition">
                          <td className="py-4 text-brand-navy font-semibold text-[13px]">
                            {c.id}
                          </td>

                          <td className="py-4 text-slate-600 text-[15px]">
                            {c.name}
                          </td>

                          <td className="py-4 text-center text-slate-400 text-[13px]">
                            {c.credits}
                          </td>

                          <td className="py-4 text-right">
                            <span
                              className={`px-4 py-[6px] text-[12px] rounded-sm font-semibold ${
                                c.grade === "S"
                                  ? "bg-brand-gold/90 text-white"
                                  : "bg-slate-100 text-brand-navy"
                              }`}
                            >
                              {c.grade}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Grades;
