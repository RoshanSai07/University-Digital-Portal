import React, { useState } from "react";

const AssessmentOverlay = ({ item, courseName, onClose }) => {
  const [file, setFile] = useState(null);

  const today = new Date().toISOString().split("T")[0];
  const isQuizActive = item.date === today;

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-[300] bg-black/50 backdrop-blur-md flex items-center justify-center animate-in fade-in duration-300">
      <div className="w-[65%] max-h-[90%] bg-white border border-slate-100 shadow-2xl rounded-sm flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-8 border-b border-slate-300 flex justify-between items-center">
          <div>
            <h2 className="text-brand-navy font-serif text-[30px] font-bold">
              {item.title}
            </h2>
            <p className="text-slate-400 italic text-sm">
              {courseName} • {item.type}
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-brand-maroon text-[22px]"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-8 space-y-8 overflow-y-auto">
          {/* Description */}
          <div>
            <h3 className="text-brand-maroon text-[20px] font-serif font-bold mb-2">
              Description
            </h3>
            <p className="text-slate-600">{item.description}</p>
          </div>

          {/* Meta */}
          <div className="flex gap-10">
            {item.dueDate && (
              <div>
                <p className="text-slate-500 text-xs uppercase">Due Date</p>
                <p className="text-brand-maroon font-bold">{item.dueDate}</p>
              </div>
            )}

            {item.date && (
              <div>
                <p className="text-slate-500 text-xs uppercase">Scheduled</p>
                <p className="text-brand-gold font-bold">{item.date}</p>
              </div>
            )}

            <div>
              <p className="text-slate-500 text-xs uppercase">Max Marks</p>
              <p className="text-brand-navy font-bold">{item.maxMarks}</p>
            </div>
          </div>

          {/* Attachments */}
          {item.attachments && (
            <div>
              <h3 className="text-brand-maroon text-[20px] font-serif font-bold mb-3">
                Attachments
              </h3>

              <div className="grid grid-cols-2 gap-4">
                {item.attachments.map((a, i) => (
                  <div
                    key={i}
                    className="border border-slate-200 p-4 flex justify-between"
                  >
                    <span>📄 {a.name}</span>
                    <span className="text-brand-gold font-serif font-bold">
                      VIEW
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {item.type === "Assignment" && (
            <div className="border-t border-slate-300 pt-6">
              <h3 className="text-brand-maroon text-[20px] font-serif font-bold mb-4">
                Submit Assignment
              </h3>

              <div className="border border-slate-200 p-6 rounded-sm space-y-4">
                {/* Hidden Input */}
                <input
                  type="file"
                  id="fileUpload"
                  className="hidden"
                  onChange={(e) => setFile(e.target.files[0])}
                />

                {/* Upload Button */}
                {!file && (
                  <label
                    htmlFor="fileUpload"
                    className="cursor-pointer bg-slate-50 border border-slate-200 px-6 py-4 flex items-center justify-between rounded-sm hover:border-brand-navy transition"
                  >
                    <span className="text-slate-500 text-sm">
                      Click to upload your submission
                    </span>

                    <span className="text-brand-gold font-bold text-xs uppercase">
                      Browse
                    </span>
                  </label>
                )}

                {/* Selected File */}
                {file && (
                  <div className="flex items-center justify-between bg-slate-50 border border-slate-200 px-5 py-3 rounded-sm">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-brand-gold">
                        description
                      </span>

                      <p className="text-slate-600 text-sm">{file.name}</p>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => setFile(null)}
                      className="cursor-pointer text-red-400 hover:text-red-600 text-xs font-bold uppercase"
                    >
                      Remove
                    </button>
                  </div>
                )}

                {/* Upload Action */}
                <button
                  disabled={!file}
                  className={`w-full px-6 py-2 rounded-sm text-white font-bold uppercase text-sm transition ${
                    file
                      ? "bg-brand-navy hover:bg-brand-maroon"
                      : "bg-slate-300 cursor-not-allowed"
                  }`}
                >
                  Submit Assignment
                </button>
              </div>
            </div>
          )}

          {item.type === "Quiz" && (
            <div className="border-t border-slate-300 pt-6">
              <h3 className="text-brand-maroon font-serif font-bold mb-4">
                Quiz Access
              </h3>

              <div className="border border-slate-200 p-6 rounded-sm flex justify-between items-center">
                <div>
                  <p className="text-slate-500 text-sm">
                    This quiz will be available on the scheduled date.
                  </p>

                  {!isQuizActive && (
                    <p className="text-slate-300 text-xs mt-1">
                      Access locked until {item.date}
                    </p>
                  )}
                </div>

                <button
                  disabled={!isQuizActive}
                  className={`px-6 py-2 rounded-sm text-white text-sm font-bold transition ${
                    isQuizActive
                      ? "bg-brand-gold hover:opacity-90"
                      : "bg-slate-300 cursor-not-allowed"
                  }`}
                >
                  {isQuizActive ? "Start Quiz" : "Locked"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AssessmentOverlay;
