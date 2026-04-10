import React, { useState } from "react";
import {
  STUDENT_REGISTERED_COURSES,
  COURSES,
  TEACHERS,
  COURSE_MATERIALS,
} from "../../../mock/mockData";
import { Badge } from "../../../components/ui";
import MaterialsOverlay from "../../../components/ui/MaterialsOverlay";

const MyCourses = () => {
  const [selectedCourse, setSelectedCourse] = useState(null);

  const getCourseDetails = (id) => COURSES.find((c) => c.id === id);
  const getFacultyName = (id) =>
    TEACHERS.find((f) => f.id === id)?.name || "Academic Staff";

  // ✅ Dynamic Credit Calculation
  const totalCredits = STUDENT_REGISTERED_COURSES.reduce((sum, reg) => {
    const course = getCourseDetails(reg.courseId);
    return sum + (course?.credits || 0);
  }, 0);

  return (
    <>
      {/* ── MAIN PAGE ── */}
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 space-y-10 pb-20">
        {/* Header */}
        <div className="flex justify-between items-end mb-10">
          <div>
            <h1 className="text-brand-navy font-serif text-[44px] font-bold tracking-tight mb-2">
              My Enrolled Courses
            </h1>
            <p className="text-slate-400 font-sans italic text-[14px]">
              Active Enrollment for Winter Semester
            </p>
          </div>

          <div className="bg-brand-navy py-4 px-6 rounded-sm">
            <p className="text-brand-gold font-serif text-[32px] font-bold">
              {totalCredits} Credits
            </p>
            <p className="text-white text-[10px] uppercase font-bold tracking-widest">
              Total Registered Capacity
            </p>
          </div>
        </div>

        {/* Courses */}
        <div className="grid grid-cols-1 gap-8">
          {STUDENT_REGISTERED_COURSES.map((reg, idx) => {
            const course = getCourseDetails(reg.courseId);
            if (!course) return null;

            const materials = COURSE_MATERIALS[course.id] || [];

            return (
              <div
                key={idx}
                className="bg-white p-10 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-100 transition-all flex justify-between items-start group rounded-sm"
              >
                {/* LEFT */}
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-2">
                    <Badge className="bg-brand-gold text-white border-none px-8 py-2 rounded-sm font-bold text-[11px] uppercase tracking-widest shadow-sm">
                      {course.type}
                    </Badge>

                    <span className="text-slate-700 text-[12px] font-bold uppercase">
                      ID: {course.id}
                    </span>
                  </div>

                  <h2 className="text-brand-navy font-display text-[28px] font-semibold mb-6 group-hover:text-brand-maroon transition-colors">
                    {course.name}
                  </h2>

                  <div className="flex flex-wrap gap-6 items-center">
                    <p className="text-slate-500 italic">
                      {getFacultyName(course.faculty)}
                    </p>
                    <p className="text-slate-500">{course.slots}</p>
                    <p className="text-slate-500">{course.credits} Credits</p>
                  </div>

                  {/* Materials Preview
                  <div className="bg-slate-50/50 border border-slate-100 p-6 rounded-sm">
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="text-brand-navy font-serif font-bold">
                        Course Materials
                      </h4>

                      <button
                        onClick={() => setSelectedCourse(course)}
                        className="text-brand-gold text-[12px] font-bold uppercase tracking-widest hover:underline"
                      >
                        View All
                      </button>
                    </div>

                    {materials.slice(0, 2).map((mat, i) => (
                      <div
                        key={i}
                        className="flex justify-between bg-white px-4 py-2 border mb-2"
                      >
                        <span>{mat.title}</span>
                        <span className="text-xs text-slate-300">
                          {mat.type}
                        </span>
                      </div>
                    ))}
                  </div> */}
                </div>

                {/* RIGHT */}
                <div className="w-1/4 flex flex-col items-end gap-6 pl-10">
                  <div className="text-right">
                    <p className="text-xs text-slate-500 font-sans uppercase">
                      Attendance
                    </p>

                    <span className="text-[32px] font-serif font-bold">
                      {reg.attendance}%
                    </span>
                  </div>

                  <button
                    onClick={() => setSelectedCourse(course)}
                    className="cursor-pointer bg-brand-navy text-white px-6 py-2 text-xs uppercase rounded-sm hover:bg-brand-maroon"
                  >
                    View Materials
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── OVERLAY ── */}
      {selectedCourse && (
        <MaterialsOverlay
          course={selectedCourse}
          materials={COURSE_MATERIALS[selectedCourse.id] || []}
          onClose={() => setSelectedCourse(null)}
        />
      )}
    </>
  );
};

export default MyCourses;
