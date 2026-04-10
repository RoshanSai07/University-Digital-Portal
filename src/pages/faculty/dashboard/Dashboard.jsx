import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { facultyService } from "../../../services/facultyService";
import useStore from "../../../store/useStore";
import { Badge } from "../../../components/ui";

const FacultyDashboard = () => {
  const { user } = useStore();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [schedule, setSchedule] = useState([]);

  useEffect(() => {
    const facultyId = user.id || "FAC002";
    facultyService.getProfile(facultyId).then(setProfile);
    facultyService.getSchedule().then(setSchedule);
  }, [user.id]);

  if (!profile) {
    return (
      <div className="h-[70vh] flex items-center justify-center text-brand-maroon font-serif text-lg animate-pulse">
        Synchronizing institutional repository...
      </div>
    );
  }

  const actionItems = [
    {
      icon: "assignment_ind",
      label: "Attendance",
      path: "/faculty/classroom/attendance",
    },
    {
      icon: "folder_copy",
      label: "Materials",
      path: "/faculty/classroom/materials",
    },
    {
      icon: "fact_check",
      label: "Grading",
      path: "/faculty/classroom/grading",
    },
    {
      icon: "science",
      label: "Research",
      path: "/faculty/profession/research",
    },
    { icon: "payments", label: "Payroll", path: "/faculty/admin/payroll" },
    { icon: "groups", label: "Mentees", path: "/faculty/admin/mentees" },
  ];

  return (
    <div className="space-y-8 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-white border border-slate-100 shadow-sm rounded-sm p-6">
        <div className="flex justify-between items-start gap-6 flex-wrap">
          <div className="flex items-center gap-5">
            <div className="relative w-32 h-35 shrink-0">
              <div className="absolute inset-0 rounded-sm border border-brand-gold/30 shadow-[0_0_20px_rgba(212,175,55,0.15)]" />
              <img
                src={profile.img}
                alt={profile.name}
                className="w-full h-full object-cover rounded-sm border border-slate-100"
              />
            </div>
            <div>
              <h1 className="text-brand-navy font-serif text-[34px] font-semibold leading-tight">
                {profile.name}
              </h1>
              <p className="text-slate-400 text-[13px] font-sans mt-1">
                {profile.id} | {profile.department}
              </p>
              <p className="text-slate-400 text-[12px] italic mt-1">
                {profile.designation}
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate("/faculty/profile")}
            className="z-5 cursor-pointer bg-brand-gold text-white px-5 py-2 text-[12px] font-bold uppercase tracking-widest rounded-sm hover:bg-brand-gold/90 transition-colors"
          >
            View Profile
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        {actionItems.map((item) => (
          <button
            key={item.label}
            onClick={() => navigate(item.path)}
            className="cursor-pointer bg-white border border-slate-100 rounded-sm p-4 flex flex-col items-center justify-center gap-2 hover:border-brand-maroon/30 hover:bg-slate-50 transition-colors"
          >
            <span className="material-symbols-outlined text-brand-maroon text-[24px]">
              {item.icon}
            </span>
            <span className="text-[11px] font-sans font-bold uppercase tracking-widest text-brand-navy">
              {item.label}
            </span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8 bg-white p-6 border border-slate-100 shadow-sm rounded-sm overflow-y-auto max-h-[80vh]">
          <h3 className="text-brand-maroon font-serif text-[22px] font-semibold mb-5 pb-3 border-b border-slate-100">
            Today&apos;s Teaching Schedule
          </h3>
          <div className="space-y-4">
            {schedule.map((cls, idx) => (
              <div
                key={`${cls.id}-${idx}`}
                className="border border-slate-100 rounded-sm p-5 bg-slate-50/40 hover:bg-white transition-colors"
              >
                <div className="flex justify-between items-start gap-3 flex-wrap mb-3">
                  <h4 className="text-brand-navy font-display text-[18px] font-semibold">
                    {cls.name || cls.course}
                  </h4>
                  <Badge className="bg-brand-navy/10 text-brand-navy border-none px-3 py-1 rounded-sm text-[10px] font-bold uppercase tracking-widest">
                    {cls.type}
                  </Badge>
                </div>
                <div className="flex flex-wrap gap-2">
                  <MetaPill icon="location_on" text={cls.room} />
                  <MetaPill icon="schedule" text={cls.time} />
                  <MetaPill icon="tag" text={cls.slot} />
                  <MetaPill icon="code" text={cls.courseId || cls.id} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="xl:col-span-4 space-y-5">
          <div className="bg-white border border-slate-100 shadow-sm rounded-sm p-5">
            <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">
              Session Attendance
            </p>
            <p className="text-brand-navy font-serif text-[38px] font-semibold leading-none">
              {profile.attendance}
            </p>
            <p className="text-slate-400 text-[11px] uppercase tracking-widest mt-2">
              58 / 58 sessions recorded
            </p>
          </div>

          <div className="bg-white border border-slate-100 shadow-sm rounded-sm p-5 h-[60vh] overflow-y-auto">
            <h4 className="text-brand-maroon font-serif text-[19px] font-semibold mb-4">
              Activity Overview
            </h4>
            <div className="space-y-3">
              {profile.activityOverview.map((item, idx) => (
                <div
                  key={idx}
                  className="border border-slate-100 rounded-sm p-4 bg-slate-50/40"
                >
                  <div className="flex justify-between items-center gap-2 mb-1">
                    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">
                      {item.title}
                    </p>
                    <span className="text-[10px] uppercase tracking-widest text-brand-maroon bg-brand-maroon/10 px-2 py-0.5 rounded-sm font-bold">
                      {item.due}
                    </span>
                  </div>
                  <p className="text-brand-navy text-[14px] font-medium">
                    {item.info}
                  </p>
                  <p className="text-brand-gold text-[10px] uppercase tracking-widest font-bold mt-1">
                    {item.stats}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white border border-slate-100 shadow-sm rounded-sm p-5">
        <h4 className="text-brand-maroon font-serif text-[19px] font-semibold mb-4">
          Notifications
        </h4>
        <ul className="space-y-3">
          {profile.announcements.map((msg, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-2 shrink-0" />
              <p className="text-[13px] text-slate-500 italic leading-relaxed">
                {msg}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const MetaPill = ({ icon, text }) => (
  <div className="flex items-center gap-1.5 bg-white border border-slate-100 rounded-sm px-3 py-1.5 text-[11px] font-bold text-slate-500 uppercase tracking-widest">
    <span className="material-symbols-outlined text-[14px] text-brand-gold">
      {icon}
    </span>
    {text}
  </div>
);

export default FacultyDashboard;
