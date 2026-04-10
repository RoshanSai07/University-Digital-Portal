import React from "react";

const ActionOverlay = ({ title, subtitle, onClose, children }) => {
  return (
    <div className="fixed inset-0 z-[250] bg-black/50 backdrop-blur-md flex items-center justify-center animate-in fade-in duration-300 p-4">
      <div className="w-[94%] md:w-[86%] xl:w-[70%] max-w-5xl max-h-[90vh] bg-white border border-slate-100 rounded-sm shadow-2xl overflow-hidden flex flex-col">
        <div className="px-7 md:px-8 py-6 md:py-7 border-b border-slate-300 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-brand-navy font-serif text-[28px] md:text-[30px] font-bold leading-tight">
              {title}
            </h2>
            {subtitle ? (
              <p className="text-slate-400 font-sans italic text-[13px] md:text-[14px] mt-1">
                {subtitle}
              </p>
            ) : null}
          </div>
          <button
            onClick={onClose}
            className="cursor-pointer w-9 h-9 rounded-sm border border-slate-200 text-slate-400 hover:text-brand-maroon hover:border-brand-maroon/30 transition-colors flex items-center justify-center"
            aria-label="Close overlay"
          >
            <span className="material-symbols-outlined text-[19px] leading-none">
              close
            </span>
          </button>
        </div>
        <div className="p-7 md:p-8 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
};

export default ActionOverlay;
