import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { studentService } from "../../../services/studentService";
import useStore from "../../../store/useStore";
import { Badge } from "../../../components/ui";
import { WEEKLY_TIMETABLE } from "../../../mock/mockData";

const StudentDashboard = () => {
  const { user } = useStore();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [schedule, setSchedule] = useState([]);
  const [assessments, setAssessments] = useState([]);

  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });

  // fallback if Sunday
  const todaySchedule = WEEKLY_TIMETABLE[today] || [];

  // OPTIONAL: sort by time (safe)
  const sortedSchedule = [...todaySchedule].sort((a, b) =>
    a.time.localeCompare(b.time),
  );

  useEffect(() => {
    const studentId = user.id || "2024BCE8001";
    studentService.getProfile(studentId).then(setProfile);
    studentService.getTimetable().then(setSchedule);
    studentService.getAssessments().then(setAssessments);
  }, [user.id]);

  if (!profile) {
    return (
      <div className="h-[90vh] flex flex-col items-center justify-center text-center space-y-4">
        <p className="text-brand-navy font-serif italic text-[18px] opacity-70 animate-pulse">
          Synchronizing Academic Records...
        </p>

        <div className="w-40 h-[1px] bg-slate-200 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-gold to-transparent animate-[wave_2s_linear_infinite]" />
        </div>

        <p className="text-[10px] font-sans uppercase tracking-[0.3em] text-slate-400">
          P.A.I.N. SYSTEM v2.0
        </p>
      </div>
    );
  }

  const actionIcons = [
    { icon: "auto_stories", label: "Academics", color: "bg-brand-gold" },
    { icon: "assignment", label: "Assignments", color: "bg-brand-gold" },
    { icon: "school", label: "Results", color: "bg-brand-gold" },
    { icon: "payments", label: "Finance", color: "bg-brand-gold" },
    { icon: "restaurant", label: "Services", color: "bg-brand-gold" },
    { icon: "home_repair_service", label: "Support", color: "bg-brand-gold" },
  ];

  return (
    <div>
      {/* ── Dashboard Layout Grid ── */}
      <div className="grid grid-cols-12 gap-8 items-start">
        {/* ── LEFT COLUMN (Main Content) ── */}
        <div className="col-span-8 space-y-10">
          {/* Profile Header Card */}
          <div className="bg-white p-6 flex gap-6 items-center border border-slate-100 shadow-sm relative rounded-sm shadow-slate-200">
            <div className="relative w-32 h-35 shrink-0">
              <div className="absolute inset-0 rounded-sm border border-brand-gold/30 shadow-[0_0_20px_rgba(212,175,55,0.15)]" />
              <img
                src={profile.img}
                alt={profile.name}
                className="w-full h-full object-cover rounded-sm border border-slate-100"
              />
            </div>

            <div className="flex-1">
              <h1 className="text-brand-navy font-serif text-[32px] font-bold leading-tight mb-1 tracking-tight">
                {profile.name}
              </h1>
              <p className="text-slate-400 font-sans text-[16px] italic mb-5 flex items-center gap-3">
                {profile.id} •{" "}
                <span className="text-brand-maroon font-display font-sans tracking-wide">
                  Bachelor of Technology in {profile.dept}
                </span>
              </p>
              <div className="flex items-center justify-between">
                <p className="text-slate-400 font-sans text-[16px] mb-0">
                  Currently studying {profile.semester}rd semester
                </p>
                <button
                  onClick={() => navigate("/student/profile")}
                  className="bg-brand-navy text-white px-10 py-1 text-[18px] font-serif font-medium hover:bg-brand-navy/90 transition-all cursor-pointer rounded-sm shadow-lg shadow-brand-gold/10 active:scale-98"
                >
                  View Profile
                </button>
              </div>
            </div>
          </div>

          {/* Class Schedule Section */}
          <div className="bg-white p-6 border border-slate-100 shadow-sm rounded-sm overflow-y-auto max-h-[90vh]">
            <h3 className="text-brand-maroon font-serif text-[32px] font-bold mb-6 pb-1 border-b border-slate-50 relative after:absolute after:bottom-0 after:left-0 after:w-25 after:h-[2.5px] after:bg-brand-gold">
              Class Schedule
            </h3>
            <div className="space-y-8">
              {sortedSchedule.length > 0 ? (
                sortedSchedule.map((cls, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-50/50 p-6 border border-slate-100 group hover:bg-white hover:border-brand-maroon/20 hover:shadow-xl hover:shadow-slate-100 transition-all flex justify-between items-center rounded-sm"
                  >
                    <div className="flex-1">
                      <div className="flex flex-wrap justify-between">
                        <h4 className="text-brand-navy font-display text-[20px] font-semibold mb-4 tracking-tight group-hover:text-brand-maroon transition-colors">
                          {cls.id} • {cls.name}
                        </h4>

                        <Badge
                          className={`flex items-center justify-center border-none px-4 py-1 mb-4 rounded-sm font-sans font-bold text-[11px] uppercase tracking-[0.1em] shadow-sm ${cls.type === "Lecture" ? "bg-brand-navy/10 text-brand-navy" : "bg-brand-maroon/10 text-brand-maroon"}`}
                        >
                          {cls.type === "Lecture"
                            ? "Lecture Access"
                            : "Lab Session"}
                        </Badge>
                      </div>

                      <div className="flex flex-wrap gap-4">
                        <div className="flex items-center gap-2 bg-white px-5 py-2 text-[14px] font-display font-bold text-slate-500 rounded-sm shadow-sm border border-slate-100">
                          <span className="material-symbols-outlined text-[16px] text-brand-gold">
                            location_on
                          </span>
                          {cls.room}
                        </div>

                        <div className="flex items-center gap-2 bg-white px-5 py-2 text-[14px] font-display font-bold text-slate-500 rounded-sm shadow-sm border border-slate-100">
                          <span className="material-symbols-outlined text-[16px] text-brand-gold">
                            schedule
                          </span>
                          {cls.time}
                        </div>

                        <div className="flex items-center gap-2 bg-white px-5 py-2 text-[14px] font-display font-bold text-slate-500 rounded-sm shadow-sm border border-slate-100">
                          <span className="material-symbols-outlined text-[16px] text-brand-gold">
                            layers
                          </span>
                          {cls.slot} Slot
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-slate-400 font-serif italic text-center">
                  No scheduled classes for today.
                </p>
              )}
            </div>
          </div>

          {/* Majestic Announcements List */}
          <div className="bg-white p-6 border border-slate-100 shadow-sm rounded-sm">
            <h3 className="text-brand-maroon font-serif text-[32px] font-bold mb-6">
              Institutional Announcements
            </h3>
            <ul className="space-y-6">
              <li className="flex gap-6 items-start group">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-2.5 shrink-0 group-hover:scale-150 transition-all group-hover:shadow-[0_0_8px_rgba(212,175,55,0.8)]" />
                <p className="text-brand-navy font-serif text-[18px] leading-[1.7] opacity-80 group-hover:opacity-100 transition-opacity">
                  Your voice matters! Head over to the{" "}
                  <span className="text-brand-gold font-bold underline underline-offset-4 decoration-brand-gold/30 hover:decoration-brand-gold transition-all cursor-pointer">
                    Survey Tab
                  </span>{" "}
                  to share your thoughts on this semester's modules.
                </p>
              </li>
              <li className="flex gap-6 items-start group">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-2.5 shrink-0 group-hover:scale-150 transition-all group-hover:shadow-[0_0_8px_rgba(212,175,55,0.8)]" />
                <p className="text-brand-navy font-serif text-[18px] leading-[1.7] opacity-80 group-hover:opacity-100 transition-opacity">
                  The portal will be offline for a quick update this Sunday from{" "}
                  <span className="font-bold text-brand-maroon italic">
                    2:00 AM to 4:00 AM
                  </span>
                  . Please save any drafts before then.
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* ── RIGHT COLUMN (Side Content) ── */}
        <div className="col-span-4 space-y-8">
          {/* Majestic CGPA Card */}
          <div className="flex flex-col shadow-2xl shadow-slate-200/50 rounded-sm overflow-hidden">
            <div className="bg-brand-maroon text-white p-3 pl-12 text-left">
              <span className="text-[18px] font-display font-medium uppercase tracking-[0.25em]">
                CGPA
              </span>
            </div>
            <div className="bg-white flex flex-col items-center justify-center p-5 border-x border-b border-slate-100">
              <div className="flex items-baseline gap-2">
                <span className="text-brand-maroon font-serif text-[48px] font-bold leading-none tracking-tighter">
                  {profile.gpa}
                </span>
                <span className="text-slate-500 font-serif text-[20px] font-medium">
                  / 10
                </span>
              </div>
              <div className="w-full h-[1px] bg-slate-100 my-4" />
              <p className="text-slate-400 font-sans text-[11px] font-bold uppercase tracking-[0.15em]">
                61 Credits Successfully Completed
              </p>
            </div>
          </div>

          {/* Quick Nav Icon Grid (Gold Theme) */}
          <div className="grid grid-cols-3 gap-4">
            {actionIcons.map((item, idx) => (
              <button
                key={idx}
                className="bg-brand-gold text-white w-30 h-20 rounded-sm flex flex-col items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-md shadow-brand-gold/10 group cursor-pointer"
              >
                <span className="material-symbols-outlined text-[32px]">
                  {item.icon}
                </span>
                <span className="text-[10px] font-sans font-bold uppercase tracking-widest mt-2 hidden group-hover:block transition-all">
                  {item.label}
                </span>
              </button>
            ))}
          </div>

          {/* Assignments Mini-Card */}
          <div className="h-[50vh] bg-white p-6 border border-slate-100 shadow-sm rounded-sm overflow-y-auto">
            <h3 className="text-brand-maroon font-serif text-[32px] font-bold mb-6">
              Assignments
            </h3>
            <div className="space-y-4">
              <div className="bg-slate-50/50 border border-slate-100 p-6 relative group hover:bg-white hover:shadow-xl hover:shadow-slate-100 transition-all cursor-pointer">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[11px] font-sans font-bold text-slate-400 uppercase tracking-tight">
                    Software Engineering
                  </span>
                  <span className="text-[11px] font-sans font-bold text-brand-maroon bg-brand-maroon/5 px-2 py-0.5 rounded-sm">
                    DUE TODAY
                  </span>
                </div>
                <p className="text-brand-navy font-display text-[20px] font-medium tracking-tight">
                  SRS Documentation
                </p>
              </div>
            </div>
          </div>

          {/* Quizzes Section */}
          <div className="h-[39vh] bg-white p-6 border border-slate-100 shadow-sm rounded-sm overflow-y-auto">
            <h3 className="text-brand-maroon font-serif text-[32px] font-bold mb-6">
              Pending Quizzes
            </h3>
            <div className="flex flex-col items-center justify-center text-slate-300 py-8 text-center">
              <span className="material-symbols-outlined text-[48px] mb-4 opacity-30 font-thin italic">
                history_edu
              </span>
              <p className="text-[14px] font-serif italic text-slate-400">
                Your examination queue is currently empty.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
