import React, { useEffect, useState } from "react";
import ActionOverlay from "../../../components/ui/ActionOverlay";
import { facultyService } from "../../../services/facultyService";

const Attendance = () => {
  const [schedule, setSchedule] = useState([]);
  const [showUpload, setShowUpload] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [attendanceRows, setAttendanceRows] = useState([]);
  const [uploadForm, setUploadForm] = useState({
    courseId: "",
    date: "",
    presentCount: "",
  });

  useEffect(() => {
    facultyService.getSchedule().then((items) => {
      setSchedule(items);
      setUploadForm((prev) => ({ ...prev, courseId: items[0]?.courseId || "" }));
    });
  }, []);

  const totalSessions = schedule.length;
  const compliance = "100%";

  const openCourseLog = (course) => {
    setSelectedCourse(course);
    facultyService.getAttendance(course.courseId).then((rows) => {
      setAttendanceRows(rows.slice(0, 10));
    });
  };

  const handleUpload = () => {
    if (!uploadForm.courseId || !uploadForm.date || !uploadForm.presentCount) return;
    setShowUpload(false);
    setUploadForm({ courseId: schedule[0]?.courseId || "", date: "", presentCount: "" });
  };

  return (
    <>
      <div className="space-y-8 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex justify-between items-end gap-5 flex-wrap">
          <div>
            <h1 className="text-brand-navy font-serif text-[42px] font-semibold leading-tight">
              Classroom Attendance Monitoring
            </h1>
            <p className="text-slate-400 text-[14px] italic mt-1">
              Session records and compliance overview
            </p>
          </div>
          <button
            onClick={() => setShowUpload(true)}
            className="cursor-pointer bg-brand-navy text-brand-gold px-5 py-2 rounded-sm text-[12px] uppercase tracking-widest font-bold hover:bg-brand-navy/90 transition-colors"
          >
            Upload Manual Log
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard label="Overall Compliance" value={compliance} valueClass="text-brand-maroon" />
          <StatCard label="Sessions Recorded" value={`${totalSessions}`} valueClass="text-brand-navy" />
          <StatCard label="Unrecorded Intervals" value="0" valueClass="text-emerald-600" />
        </div>

        <div className="bg-white border border-slate-100 shadow-sm rounded-sm overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <th className="p-5">Course</th>
                <th className="p-5">Type</th>
                <th className="p-5">Last Recorded</th>
                <th className="p-5 text-right">Status</th>
                <th className="p-5 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {schedule.map((cls, idx) => (
                <tr key={`${cls.id}-${idx}`} className="hover:bg-slate-50/40 transition-colors">
                  <td className="p-5">
                    <p className="text-brand-navy font-serif text-[18px] font-semibold">{cls.name || cls.course}</p>
                    <p className="text-slate-300 text-[10px] font-bold uppercase tracking-widest mt-1">
                      {cls.courseId} | {cls.slot}
                    </p>
                  </td>
                  <td className="p-5 text-[12px] uppercase tracking-widest text-slate-500 font-bold">{cls.type}</td>
                  <td className="p-5 text-[13px] text-slate-500">Today, {(cls.time || "").split(" - ")[0] || "09:00"}</td>
                  <td className="p-5 text-right">
                    <span className="bg-emerald-50 border border-emerald-100 text-emerald-600 px-3 py-1 rounded-sm text-[10px] font-bold uppercase tracking-widest">
                      Synchronized
                    </span>
                  </td>
                  <td className="p-5 text-center">
                    <button
                      onClick={() => openCourseLog(cls)}
                      className="cursor-pointer bg-brand-maroon text-white px-4 py-2 rounded-sm text-[11px] uppercase tracking-widest font-bold hover:bg-brand-maroon/90 transition-colors"
                    >
                      Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showUpload ? (
        <ActionOverlay
          title="Upload Manual Attendance Log"
          subtitle="Push offline attendance record to portal"
          onClose={() => setShowUpload(false)}
        >
          <div className="space-y-3">
            <select
              value={uploadForm.courseId}
              onChange={(e) => setUploadForm((prev) => ({ ...prev, courseId: e.target.value }))}
              className="border border-slate-200 p-3 text-sm w-full"
            >
              {schedule.map((item, idx) => (
                <option key={`${item.id}-${idx}`} value={item.courseId}>
                  {item.courseId} - {item.name || item.course}
                </option>
              ))}
            </select>
            <input
              type="date"
              value={uploadForm.date}
              onChange={(e) => setUploadForm((prev) => ({ ...prev, date: e.target.value }))}
              className="border border-slate-200 p-3 text-sm w-full"
            />
            <input
              type="number"
              min="1"
              placeholder="Present count"
              value={uploadForm.presentCount}
              onChange={(e) => setUploadForm((prev) => ({ ...prev, presentCount: e.target.value }))}
              className="border border-slate-200 p-3 text-sm w-full"
            />
            <button
              onClick={handleUpload}
              className="cursor-pointer w-full bg-brand-navy text-white py-3 text-xs uppercase tracking-widest font-bold"
            >
              Submit Log
            </button>
          </div>
        </ActionOverlay>
      ) : null}

      {selectedCourse ? (
        <ActionOverlay
          title="Attendance Review"
          subtitle={`${selectedCourse.courseId} - ${selectedCourse.name || selectedCourse.course}`}
          onClose={() => {
            setSelectedCourse(null);
            setAttendanceRows([]);
          }}
        >
          <div className="space-y-2">
            {attendanceRows.map((row) => (
              <div key={row.id} className="border border-slate-100 rounded-sm p-3 bg-slate-50/40 flex justify-between items-center gap-3">
                <div>
                  <p className="text-brand-navy text-[14px] font-medium">{row.name}</p>
                  <p className="text-slate-400 text-[10px] uppercase tracking-widest font-bold">{row.id}</p>
                </div>
                <span className={`px-2.5 py-1 rounded-sm text-[10px] uppercase tracking-widest font-bold ${row.status === "Present" ? "bg-emerald-50 text-emerald-600 border border-emerald-100" : "bg-rose-50 text-rose-600 border border-rose-100"}`}>
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </ActionOverlay>
      ) : null}
    </>
  );
};

const StatCard = ({ label, value, valueClass }) => (
  <div className="bg-white border border-slate-100 rounded-sm shadow-sm p-5 text-center">
    <p className={`font-serif text-[34px] font-semibold leading-none ${valueClass}`}>{value}</p>
    <p className="text-[11px] uppercase tracking-widest text-slate-400 font-bold mt-2">{label}</p>
  </div>
);

export default Attendance;
