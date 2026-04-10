import React, { useEffect, useMemo, useState } from "react";
import ActionOverlay from "../../../components/ui/ActionOverlay";
import { facultyService } from "../../../services/facultyService";

const Grading = () => {
  const [submissions, setSubmissions] = useState([]);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [showUpload, setShowUpload] = useState(false);
  const [uploadForm, setUploadForm] = useState({ courseId: "", title: "", fileRef: "" });

  useEffect(() => {
    facultyService.getAssessments("ALL").then((items) => {
      const mapped = items.map((item) => ({
        id: item.id,
        courseId: item.courseId,
        course: item.course,
        type: item.title,
        submissions: item.totalStudents,
        pending: Math.max(item.totalStudents - item.submissions, 0),
        due: `Due ${item.dueDate}`,
        status:
          item.status === "Draft"
            ? "Awaiting Action"
            : item.submissions === item.totalStudents
              ? "Resolved"
              : "In Progress",
      }));

      setSubmissions(mapped);
      setUploadForm((prev) => ({ ...prev, courseId: mapped[0]?.courseId || "" }));
    });
  }, []);

  const total = submissions.reduce((sum, item) => sum + item.submissions, 0);
  const pending = submissions.reduce((sum, item) => sum + item.pending, 0);
  const progress = Math.round(((total - pending) / Math.max(total, 1)) * 100);

  const markOne = () => {
    if (!selectedSubmission || selectedSubmission.pending === 0) return;

    setSubmissions((prev) =>
      prev.map((item) =>
        item.id === selectedSubmission.id
          ? {
              ...item,
              pending: Math.max(item.pending - 1, 0),
              status: item.pending - 1 <= 0 ? "Resolved" : "In Progress",
            }
          : item,
      ),
    );

    setSelectedSubmission((prev) => {
      if (!prev) return prev;
      const nextPending = Math.max(prev.pending - 1, 0);
      return {
        ...prev,
        pending: nextPending,
        status: nextPending === 0 ? "Resolved" : "In Progress",
      };
    });
  };

  const selectedSummary = useMemo(
    () => submissions.find((item) => item.id === selectedSubmission?.id),
    [submissions, selectedSubmission?.id],
  );

  return (
    <>
      <div className="space-y-8 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex justify-between items-end gap-5 flex-wrap">
          <div>
            <h1 className="text-brand-navy font-serif text-[42px] font-semibold leading-tight">
              Grading and Moderation Hub
            </h1>
            <p className="text-slate-400 text-[14px] italic mt-1">
              Assessment flow, pending scripts, and publication status
            </p>
          </div>
          <button
            onClick={() => setShowUpload(true)}
            className="cursor-pointer bg-brand-maroon text-brand-gold px-5 py-2 rounded-sm text-[12px] uppercase tracking-widest font-bold hover:bg-brand-maroon/90 transition-colors"
          >
            Upload Grade Sheets
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard label="Total Submissions" value={`${total}`} valueClass="text-brand-navy" />
          <StatCard label="Pending Evaluation" value={`${pending}`} valueClass="text-brand-maroon" />
          <StatCard label="Progress" value={`${progress}%`} valueClass="text-emerald-600" />
        </div>

        <div className="space-y-4">
          {submissions.map((sub) => (
            <div
              key={sub.id}
              className="bg-white border border-slate-100 rounded-sm shadow-sm p-5 hover:border-brand-maroon/20 transition-colors"
            >
              <div className="flex justify-between items-start gap-4 flex-wrap mb-3">
                <div>
                  <p className="text-slate-300 text-[10px] uppercase tracking-widest font-bold mb-1">
                    {sub.courseId} | {sub.id}
                  </p>
                  <h4 className="text-brand-navy font-serif text-[20px] font-semibold">{sub.course}</h4>
                  <p className="text-slate-500 text-[13px] mt-1">{sub.type}</p>
                </div>

                <div className="text-right">
                  <span
                    className={`px-3 py-1 rounded-sm text-[10px] font-bold uppercase tracking-widest ${
                      sub.status === "Resolved"
                        ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                        : sub.status === "In Progress"
                          ? "bg-amber-50 text-amber-600 border border-amber-100"
                          : "bg-rose-50 text-rose-600 border border-rose-100"
                    }`}
                  >
                    {sub.status}
                  </span>
                  <p className="text-[11px] text-slate-400 uppercase tracking-widest font-bold mt-2">{sub.due}</p>
                </div>
              </div>

              <div className="flex justify-between items-center gap-4 flex-wrap border-t border-slate-100 pt-3">
                <p className="text-slate-500 text-[12px] uppercase tracking-widest font-bold">
                  {sub.submissions} total | {sub.pending} pending
                </p>
                <button
                  onClick={() => setSelectedSubmission(sub)}
                  className="cursor-pointer bg-brand-navy text-white px-4 py-2 rounded-sm text-[11px] uppercase tracking-widest font-bold hover:bg-brand-maroon transition-colors"
                >
                  Initiate Marking
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedSubmission ? (
        <ActionOverlay
          title="Marking Console"
          subtitle={`${selectedSubmission.id} | ${selectedSubmission.course}`}
          onClose={() => setSelectedSubmission(null)}
        >
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Mini label="Assessment" value={selectedSubmission.type} />
              <Mini label="Status" value={selectedSummary?.status || selectedSubmission.status} />
              <Mini label="Total" value={`${selectedSubmission.submissions}`} />
              <Mini label="Pending" value={`${selectedSummary?.pending ?? selectedSubmission.pending}`} />
            </div>
            <button
              onClick={markOne}
              className="cursor-pointer w-full bg-brand-maroon text-white py-3 text-xs uppercase tracking-widest font-bold"
            >
              Mark Next Submission
            </button>
          </div>
        </ActionOverlay>
      ) : null}

      {showUpload ? (
        <ActionOverlay
          title="Upload Grade Sheet"
          subtitle="Publish moderated marks to evaluation pipeline"
          onClose={() => setShowUpload(false)}
        >
          <div className="space-y-3">
            <input
              value={uploadForm.courseId}
              onChange={(e) => setUploadForm((prev) => ({ ...prev, courseId: e.target.value }))}
              placeholder="Course ID"
              className="border border-slate-200 p-3 text-sm w-full"
            />
            <input
              value={uploadForm.title}
              onChange={(e) => setUploadForm((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="Sheet title"
              className="border border-slate-200 p-3 text-sm w-full"
            />
            <input
              value={uploadForm.fileRef}
              onChange={(e) => setUploadForm((prev) => ({ ...prev, fileRef: e.target.value }))}
              placeholder="File reference"
              className="border border-slate-200 p-3 text-sm w-full"
            />
            <button
              onClick={() => setShowUpload(false)}
              className="cursor-pointer w-full bg-brand-navy text-white py-3 text-xs uppercase tracking-widest font-bold"
            >
              Submit Sheet
            </button>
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

const Mini = ({ label, value }) => (
  <div className="border border-slate-100 rounded-sm p-3 bg-slate-50/40">
    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">{label}</p>
    <p className="text-brand-navy text-[14px] font-medium">{value}</p>
  </div>
);

export default Grading;
