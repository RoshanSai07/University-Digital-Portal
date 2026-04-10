import React from "react";
import { Badge } from "../../components/ui";

const GenericFeature = ({ title, subtitle, icon, items = [], type = "list" }) => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 space-y-10 pb-20">
      
      {/* Page Header */}
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-brand-navy font-serif text-[36px] font-bold tracking-tight mb-2">{title}</h1>
          <p className="text-slate-400 font-sans italic text-[14px]">{subtitle}</p>
        </div>
        <div className="bg-brand-maroon text-white px-8 py-3 rounded-sm flex items-center gap-3 shadow-lg shadow-brand-maroon/20 hover:scale-105 transition-all cursor-pointer">
           <span className="material-symbols-outlined text-brand-gold text-[20px]">{icon}</span>
           <p className="font-display font-medium text-[12px] uppercase tracking-[0.25em] text-brand-gold">Manage Module</p>
        </div>
      </div>

      {type === "grid" ? (
        <div className="grid grid-cols-3 gap-6">
          {items.map((item, idx) => (
             <div key={idx} className="bg-white p-6 border border-slate-100 shadow-sm rounded-sm hover:border-brand-maroon/20 hover:shadow-xl transition-all group overflow-hidden relative cursor-pointer">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                   <span className="material-symbols-outlined text-[64px] text-brand-navy">{icon}</span>
                </div>
                <Badge className="bg-slate-50 text-slate-400 border-none px-3 py-1 mb-4 rounded-sm font-bold text-[9px] uppercase tracking-widest">
                  {item.tag || "Record"}
                </Badge>
                <h4 className="text-brand-navy font-serif text-[20px] font-bold mb-3 group-hover:text-brand-maroon transition-colors line-clamp-1">{item.title}</h4>
                <p className="text-slate-400 font-sans text-[12px] italic opacity-80 line-clamp-2 leading-relaxed">
                   {item.desc}
                </p>
             </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-white p-6 border border-slate-100 shadow-sm rounded-sm mb-6">
             <h3 className="text-brand-maroon font-serif text-[18px] font-bold mb-6 pb-3 border-b border-slate-50 relative after:absolute after:bottom-0 after:left-0 after:w-16 after:h-0.5 after:bg-brand-gold uppercase tracking-[0.1em]">
               Active Ledger Directory
             </h3>
             <div className="space-y-4 pt-2">
               {items.map((item, idx) => (
                 <div key={idx} className="flex justify-between items-center p-4 bg-slate-50 border border-slate-100 group hover:bg-white hover:border-brand-maroon/20 hover:shadow-md transition-all rounded-sm cursor-pointer">
                    <div className="flex gap-4 items-center">
                       <span className="material-symbols-outlined text-brand-gold">{icon}</span>
                       <div>
                          <p className="text-brand-navy font-display font-bold text-[15px] group-hover:text-brand-maroon transition-colors">{item.title}</p>
                          <p className="text-slate-400 font-sans text-[11px] uppercase tracking-widest mt-1">{item.desc}</p>
                       </div>
                    </div>
                    <button className="text-slate-300 font-sans text-[11px] uppercase tracking-widest font-bold group-hover:text-brand-navy flex items-center gap-1 transition-all">
                       View Data <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                    </button>
                 </div>
               ))}
               {items.length === 0 && (
                 <p className="text-slate-400 font-serif italic text-center py-6">No records found for this institutional module.</p>
               )}
             </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default GenericFeature;
