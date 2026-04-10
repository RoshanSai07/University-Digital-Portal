import React, { useState } from "react";
import { ASSESSMENTS, COURSES } from "../../../mock/mockData";
import AssessmentOverlay from "../../../components/ui/AssessmentOverlay";

const Assessments = () => {
  const [selected, setSelected] = useState(null);

  const getCourseName = (id) => COURSES.find((c) => c.id === id)?.name || id;

  const assignments = ASSESSMENTS.filter((a) => a.type === "Assignment");
  const quizzes = ASSESSMENTS.filter((a) => a.type === "Quiz");

  return (
    <>
      <div className="space-y-12 pb-20">
        {/* Header */}
        <div>
          <h1 className="text-brand-navy font-serif text-[48px] font-bold mb-2">
            Assessments
          </h1>
          <p className="text-slate-400 italic">
            Academic Tasks & Evaluation Timeline
          </p>
        </div>

        {/* ── ASSIGNMENTS ── */}
        <div className="bg-white border border-slate-100 p-8 shadow-sm rounded-sm">
          <h2 className="text-brand-maroon font-serif text-[26px] font-bold mb-6">
            Assignments Due
          </h2>

          <div className="grid grid-cols-2 gap-6">
            {assignments.map((item, idx) => (
              <div
                key={idx}
                className="border border-slate-100 p-6 rounded-sm hover:shadow-sm transition-all flex flex-col justify-between"
              >
                <div>
                  <p className="text-slate-300 text-xs uppercase mb-1">
                    {getCourseName(item.courseId)}
                  </p>

                  <h3 className="text-brand-navy font-display text-[18px] font-semibold mb-4">
                    {item.title}
                  </h3>
                </div>

                <div className="flex justify-between items-center mt-4">
                  <p className="text-brand-maroon font-bold text-sm">
                    Due: {item.dueDate}
                  </p>

                  <button
                    onClick={() => setSelected(item)}
                    className="cursor-pointer bg-brand-navy text-white px-4 py-1.5 text-xs uppercase rounded-sm hover:bg-brand-maroon"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── QUIZZES ── */}
        <div className="bg-white border border-slate-100 p-8 shadow-sm rounded-sm">
          <h2 className="text-brand-maroon font-serif text-[26px] font-bold mb-6">
            Upcoming Quizzes
          </h2>

          <div className="grid grid-cols-2 gap-6">
            {quizzes.map((item, idx) => (
              <div
                key={idx}
                className="border border-slate-100 p-6 rounded-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <p className="text-slate-300 text-xs uppercase mb-1">
                    {getCourseName(item.courseId)}
                  </p>

                  <h3 className="text-brand-navy font-display text-[18px] font-semibold mb-4">
                    {item.title}
                  </h3>
                </div>

                <div className="flex justify-between items-center mt-4">
                  <p className="text-brand-gold font-bold text-sm">
                    {item.date}
                  </p>

                  <button
                    onClick={() => setSelected(item)}
                    className="cursor-pointer bg-brand-navy text-white px-4 py-1.5 text-xs uppercase rounded-sm hover:bg-brand-maroon"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Overlay */}
      {selected && (
        <AssessmentOverlay
          item={selected}
          courseName={getCourseName(selected.courseId)}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
};

export default Assessments;
