import React from "react";

const MaterialsOverlay = ({ course, materials, onClose }) => {
  if (!course) return null;

  return (
    <div className="fixed inset-0 z-[240] bg-black/50 backdrop-blur-md flex items-center justify-center animate-in fade-in duration-300 p-4">
      <div className="w-[94%] md:w-[86%] xl:w-[78%] max-w-6xl max-h-[90vh] bg-white border border-slate-100 shadow-2xl rounded-sm flex flex-col overflow-hidden">
        <div className="p-7 md:p-8 border-b border-slate-300 flex justify-between items-start gap-4">
          <div>
            <h2 className="text-brand-navy font-serif text-[28px] md:text-[30px] font-bold leading-tight">
              {course.name}
            </h2>
            <p className="text-slate-400 italic text-sm mt-1">
              Course Materials Repository
            </p>
          </div>

          <button
            onClick={onClose}
            className="cursor-pointer w-9 h-9 rounded-sm border border-slate-200 text-slate-400 hover:text-brand-maroon hover:border-brand-maroon/30 transition-colors flex items-center justify-center"
            aria-label="Close materials overlay"
          >
            <span className="material-symbols-outlined text-[19px] leading-none">
              close
            </span>
          </button>
        </div>

        <div className="p-7 md:p-8 overflow-y-auto">
          {materials.length === 0 ? (
            <div className="border border-slate-100 rounded-sm p-8 text-center text-slate-400 italic">
              No materials uploaded for this course yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {materials.map((mat, idx) => (
                <div
                  key={`${mat.title}-${idx}`}
                  className="border border-slate-100 p-4 rounded-sm bg-white hover:shadow-sm transition-shadow"
                >
                  {/* Fake Document Preview */}
                  <div className="relative h-40 bg-gradient-to-br from-slate-50 to-slate-100 flex justify-between gap-3 items-center justify-center border-b border-slate-100 mb-3">
                    <span className="absolute top-4 left-5 material-symbols-outlined text-slate-300 text-[22px]">
                      description
                    </span>
                    <span className="absolute top-5 right-5 text-[10px] uppercase tracking-widest font-sans text-slate-400">
                      {mat.uploadedOn}
                    </span>
                  </div>
                  <p className="text-brand-navy font-display text-[16px] font-semibold leading-tight mb-2">
                    {mat.title}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-widest text-brand-maroon font-bold">
                      {mat.type}
                    </span>
                    <button className="cursor-pointer text-[11px] uppercase tracking-widest text-brand-navy font-bold hover:text-brand-maroon transition-colors">
                      View
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MaterialsOverlay;
