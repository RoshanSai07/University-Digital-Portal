import React, { useState } from "react";
import ActionOverlay from "../../../components/ui/ActionOverlay";

const Mentees = () => {
  const mentees = [
    {
      id: "2024BCE8001",
      name: "Emily Carter",
      dept: "CSE",
      semester: 3,
      cgpa: "9.42",
      status: "Active",
      attendance: "91%",
      alerts: 0,
      mentorNote: "Consistent performer. Encourage research publication exposure.",
    },
    {
      id: "2024BCE8002",
      name: "Aditi Krishnan",
      dept: "CSE",
      semester: 3,
      cgpa: "9.45",
      status: "Active",
      attendance: "92%",
      alerts: 0,
      mentorNote: "Strong in labs and class discussion. Suggest teaching assistantship.",
    },
    {
      id: "2024BCE8012",
      name: "Vikram Sethi",
      dept: "CSE",
      semester: 3,
      cgpa: "6.82",
      status: "Warning",
      attendance: "68%",
      alerts: 2,
      mentorNote: "Needs corrective plan with weekly attendance and tutorial checkpoints.",
    },
    {
      id: "2024BCE8024",
      name: "Sanya Malhotra",
      dept: "CSE",
      semester: 3,
      cgpa: "8.12",
      status: "Active",
      attendance: "78%",
      alerts: 1,
      mentorNote: "Improve regularity and submit pending assignment backlog.",
    },
  ];

  const [selectedMentee, setSelectedMentee] = useState(null);
  const [isMeetingOpen, setIsMeetingOpen] = useState(false);
  const [meetingForm, setMeetingForm] = useState({
    menteeId: mentees[0].id,
    date: "",
    agenda: "Academic Progress Review",
  });

  const warning = mentees.filter((item) => item.status === "Warning").length;
  const active = mentees.length - warning;
  const avgAttendance = Math.round(
    mentees.reduce((sum, item) => sum + Number.parseFloat(item.attendance), 0) / mentees.length,
  );
  const stats = { total: mentees.length, active, warning, avgAttendance };

  const submitMeeting = () => {
    if (!meetingForm.menteeId || !meetingForm.date || !meetingForm.agenda) return;
    setIsMeetingOpen(false);
    setMeetingForm({ menteeId: mentees[0].id, date: "", agenda: "Academic Progress Review" });
  };

  return (
    <>
      <div className="space-y-8 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex justify-between items-end gap-5 flex-wrap">
          <div>
            <h1 className="text-brand-navy font-serif text-[42px] font-semibold leading-tight">
              Academic Mentee Oversight
            </h1>
            <p className="text-slate-400 text-[14px] italic mt-1">
              Scholarly progress, intervention signals, and mentoring cadence
            </p>
          </div>
          <button
            onClick={() => setIsMeetingOpen(true)}
            className="cursor-pointer bg-brand-navy text-brand-gold px-5 py-2 rounded-sm text-[12px] uppercase tracking-widest font-bold hover:bg-brand-navy/90 transition-colors"
          >
            Schedule Meeting
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard label="Total Mentees" value={`${stats.total}`} valueClass="text-brand-navy" />
          <StatCard label="Active" value={`${stats.active}`} valueClass="text-emerald-600" />
          <StatCard label="Needs Attention" value={`${stats.warning}`} valueClass="text-brand-maroon" />
          <StatCard label="Avg Attendance" value={`${stats.avgAttendance}%`} valueClass="text-brand-navy" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          {mentees.map((mentee) => {
            const cgpaValue = Number.parseFloat(mentee.cgpa);
            const attendanceValue = Number.parseFloat(mentee.attendance);
            const lowCgpa = cgpaValue < 7;
            const lowAttendance = attendanceValue < 75;

            return (
              <div
                key={mentee.id}
                className="bg-white border border-slate-100 rounded-sm shadow-sm p-5 hover:border-brand-maroon/20 transition-colors"
              >
                <div className="flex justify-between items-start gap-4 mb-4 flex-wrap">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-slate-50 border border-slate-200 rounded-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-slate-300">person</span>
                    </div>
                    <div>
                      <h4 className="text-brand-navy font-serif text-[20px] font-semibold leading-tight">
                        {mentee.name}
                      </h4>
                      <p className="text-slate-400 text-[10px] uppercase tracking-widest font-bold mt-1">
                        {mentee.id} | {mentee.dept} | Semester {mentee.semester}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span
                      className={`px-3 py-1 rounded-sm text-[10px] uppercase tracking-widest font-bold ${
                        mentee.status === "Warning"
                          ? "bg-rose-50 text-rose-600 border border-rose-100"
                          : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                      }`}
                    >
                      {mentee.status}
                    </span>
                    {mentee.alerts > 0 ? (
                      <p className="text-[10px] uppercase tracking-widest text-brand-maroon font-bold mt-2">
                        {mentee.alerts} alert{mentee.alerts > 1 ? "s" : ""}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <Metric label="CGPA" value={mentee.cgpa} danger={lowCgpa} />
                  <Metric label="Attendance" value={mentee.attendance} danger={lowAttendance} />
                </div>

                <div className="bg-slate-50/40 border border-slate-100 rounded-sm p-3 mb-4">
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">Mentor Note</p>
                  <p className="text-slate-500 text-[13px] leading-relaxed">{mentee.mentorNote}</p>
                </div>

                <div className="flex justify-end gap-2 flex-wrap">
                  <button
                    onClick={() => {
                      setMeetingForm((prev) => ({ ...prev, menteeId: mentee.id }));
                      setIsMeetingOpen(true);
                    }}
                    className="cursor-pointer border border-brand-navy/20 text-brand-navy px-3 py-1.5 rounded-sm text-[11px] uppercase tracking-widest font-bold hover:bg-brand-navy hover:text-white transition-colors"
                  >
                    Plan Meeting
                  </button>
                  <button
                    onClick={() => setSelectedMentee(mentee)}
                    className="cursor-pointer border border-brand-maroon/30 text-brand-maroon px-3 py-1.5 rounded-sm text-[11px] uppercase tracking-widest font-bold hover:bg-brand-maroon hover:text-white transition-colors"
                  >
                    Full Portfolio
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {isMeetingOpen ? (
        <ActionOverlay
          title="Schedule Mentoring Session"
          subtitle="Create a structured check-in for academic follow-up"
          onClose={() => setIsMeetingOpen(false)}
        >
          <div className="space-y-3">
            <select
              value={meetingForm.menteeId}
              onChange={(e) => setMeetingForm((prev) => ({ ...prev, menteeId: e.target.value }))}
              className="border border-slate-200 p-3 text-sm w-full"
            >
              {mentees.map((mentee) => (
                <option key={mentee.id} value={mentee.id}>
                  {mentee.id} - {mentee.name}
                </option>
              ))}
            </select>
            <input
              type="date"
              value={meetingForm.date}
              onChange={(e) => setMeetingForm((prev) => ({ ...prev, date: e.target.value }))}
              className="border border-slate-200 p-3 text-sm w-full"
            />
            <input
              value={meetingForm.agenda}
              onChange={(e) => setMeetingForm((prev) => ({ ...prev, agenda: e.target.value }))}
              placeholder="Agenda"
              className="border border-slate-200 p-3 text-sm w-full"
            />
            <button
              onClick={submitMeeting}
              className="cursor-pointer w-full bg-brand-navy text-white py-3 text-xs uppercase tracking-widest font-bold"
            >
              Confirm Meeting Slot
            </button>
          </div>
        </ActionOverlay>
      ) : null}

      {selectedMentee ? (
        <ActionOverlay
          title="Mentee Portfolio"
          subtitle={`${selectedMentee.id} | ${selectedMentee.name}`}
          onClose={() => setSelectedMentee(null)}
        >
          <div className="space-y-4">
            <Info label="Department" value={selectedMentee.dept} />
            <Info label="Semester" value={`${selectedMentee.semester}`} />
            <Info label="Current CGPA" value={selectedMentee.cgpa} />
            <Info label="Attendance" value={selectedMentee.attendance} />
            <Info label="Advisory Status" value={selectedMentee.status} />
            <Info label="Open Alerts" value={`${selectedMentee.alerts}`} />
            <Info label="Mentor Note" value={selectedMentee.mentorNote} />
            <button
              onClick={() => setSelectedMentee(null)}
              className="cursor-pointer w-full bg-brand-maroon text-white py-3 text-xs uppercase tracking-widest font-bold"
            >
              Close Portfolio
            </button>
          </div>
        </ActionOverlay>
      ) : null}
    </>
  );
};

const Metric = ({ label, value, danger }) => (
  <div className="border border-slate-100 rounded-sm p-3 bg-slate-50/40">
    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">{label}</p>
    <p className={`font-display text-[20px] font-semibold ${danger ? "text-brand-maroon" : "text-brand-navy"}`}>
      {value}
    </p>
  </div>
);

const StatCard = ({ label, value, valueClass }) => (
  <div className="bg-white border border-slate-100 rounded-sm shadow-sm p-5 text-center">
    <p className={`font-serif text-[30px] font-semibold leading-none ${valueClass}`}>{value}</p>
    <p className="text-[11px] uppercase tracking-widest text-slate-400 font-bold mt-2">{label}</p>
  </div>
);

const Info = ({ label, value }) => (
  <div className="border border-slate-100 rounded-sm p-3 bg-slate-50/40">
    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">{label}</p>
    <p className="text-brand-navy text-[14px] font-medium">{value}</p>
  </div>
);

export default Mentees;
